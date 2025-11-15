import type { AWS } from "@serverless/typescript";

const serverlessConfiguration: AWS = {
  service: "appointment-service",
  frameworkVersion: "4",

  provider: {
    name: "aws",
    runtime: "nodejs20.x",
    region: "us-east-1",
    environment: {
      TABLE_NAME: "${self:service}-appointments-${opt:stage, 'dev'}",
      TOPIC_ARN:
        "arn:aws:sns:${aws:region}:${aws:accountId}:${self:service}-topic",
      EVENT_BUS_NAME: "appointment-events",
    },
    iam: {
      role: {
        statements: [
          {
            Effect: "Allow",
            Action: [
              "dynamodb:PutItem",
              "dynamodb:GetItem",
              "dynamodb:Query",
              "dynamodb:UpdateItem",
            ],
            Resource: [
              "arn:aws:dynamodb:${self:provider.region}:${aws:accountId}:table/${self:provider.environment.TABLE_NAME}",
            ],
          },
          {
            Effect: "Allow",
            Action: ["sns:Publish"],
            Resource:
              "arn:aws:sns:${aws:region}:${aws:accountId}:${self:service}-topic",
          },
          {
            Effect: "Allow",
            Action: ["events:PutEvents"],
            Resource:
              "arn:aws:events:${self:provider.region}:${aws:accountId}:event-bus/appointment-events",
          },
        ],
      },
    },
  },

  build: {
    esbuild: {
      bundle: true,
      minify: false,
      sourcemap: true,
      target: "node20",
    },
  },

  functions: {
    appointmentGet: {
      handler:
        "src/infrastructure/controllers/appointment-get-controller.handler",
      events: [
        {
          httpApi: {
            path: "/appointment/{insuredId}",
            method: "get",
          },
        },
      ],
    },

    appointmentPost: {
      handler:
        "src/infrastructure/controllers/appointment-post-controller.handler",
      events: [
        {
          httpApi: {
            path: "/appointment",
            method: "post",
          },
        },
      ],
    },

    appointmentSqs: {
      handler:
        "src/infrastructure/controllers-listeners/appointment-sqs-controller.handler",
      events: [
        {
          sqs: {
            arn: { "Fn::GetAtt": ["EventBridgeQueue", "Arn"] },
          },
        },
      ],
    },

    appointmentPe: {
      handler:
        "src/infrastructure/controllers-listeners/appointment-pe-controller.handler",
      events: [
        {
          sqs: {
            arn: { "Fn::GetAtt": ["SQSQueuePE", "Arn"] },
          },
        },
      ],
    },

    appointmentCl: {
      handler:
        "src/infrastructure/controllers-listeners/appointment-cl-controller.handler",
      events: [
        {
          sqs: {
            arn: { "Fn::GetAtt": ["SQSQueueCL", "Arn"] },
          },
        },
      ],
    },
  },

  resources: {
    Resources: {
      AppointmentsTable: {
        Type: "AWS::DynamoDB::Table",
        Properties: {
          TableName: "${self:provider.environment.TABLE_NAME}",
          AttributeDefinitions: [
            { AttributeName: "insuredId", AttributeType: "S" },
            { AttributeName: "scheduleId", AttributeType: "N" },
          ],
          KeySchema: [
            { AttributeName: "insuredId", KeyType: "HASH" },
            { AttributeName: "scheduleId", KeyType: "RANGE" },
          ],
          BillingMode: "PAY_PER_REQUEST",
        },
      },

      SNSTopic: {
        Type: "AWS::SNS::Topic",
        Properties: {
          TopicName: "${self:service}-topic",
        },
      },

      SQSQueuePE: {
        Type: "AWS::SQS::Queue",
        Properties: {
          QueueName: "${self:service}-PE-queue",
        },
      },

      QueuePEPolicy: {
        Type: "AWS::SQS::QueuePolicy",
        Properties: {
          Queues: [{ Ref: "SQSQueuePE" }],
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Sid: "AllowSNSPublish",
                Effect: "Allow",
                Principal: { Service: "sns.amazonaws.com" },
                Action: "SQS:SendMessage",
                Resource: { "Fn::GetAtt": ["SQSQueuePE", "Arn"] },
                Condition: {
                  ArnLike: {
                    "aws:SourceArn": { Ref: "SNSTopic" },
                  },
                },
              },
            ],
          },
        },
      },

      SNSSubscriptionPE: {
        Type: "AWS::SNS::Subscription",
        DependsOn: ["SNSTopic"],
        Properties: {
          Protocol: "sqs",
          TopicArn:
            "arn:aws:sns:${aws:region}:${aws:accountId}:${self:service}-topic",
          Endpoint:
            "arn:aws:sqs:${aws:region}:${aws:accountId}:${self:service}-PE-queue",
          FilterPolicy: {
            countryISO: ["PE"],
          },
        },
      },

      SQSQueueCL: {
        Type: "AWS::SQS::Queue",
        Properties: {
          QueueName: "${self:service}-CL-queue",
        },
      },

      QueueCLPolicy: {
        Type: "AWS::SQS::QueuePolicy",
        Properties: {
          Queues: [{ Ref: "SQSQueueCL" }],
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Sid: "AllowSNSPublish",
                Effect: "Allow",
                Principal: { Service: "sns.amazonaws.com" },
                Action: "SQS:SendMessage",
                Resource: { "Fn::GetAtt": ["SQSQueueCL", "Arn"] },
                Condition: {
                  ArnLike: {
                    "aws:SourceArn": { Ref: "SNSTopic" },
                  },
                },
              },
            ],
          },
        },
      },

      SNSSubscriptionCL: {
        Type: "AWS::SNS::Subscription",
        DependsOn: ["SNSTopic"],
        Properties: {
          Protocol: "sqs",
          TopicArn:
            "arn:aws:sns:${aws:region}:${aws:accountId}:${self:service}-topic",
          Endpoint:
            "arn:aws:sqs:${aws:region}:${aws:accountId}:${self:service}-CL-queue",
          FilterPolicy: {
            countryISO: ["CL"],
          },
        },
      },

      AppointmentEventBus: {
        Type: "AWS::Events::EventBus",
        Properties: {
          Name: "appointment-events",
        },
      },

      EventBridgeQueue: {
        Type: "AWS::SQS::Queue",
        Properties: {
          QueueName: "appointment-events-queue",
        },
      },

      EventBridgeQueuePolicy: {
        Type: "AWS::SQS::QueuePolicy",
        Properties: {
          Queues: [{ Ref: "EventBridgeQueue" }],
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Principal: { Service: "events.amazonaws.com" },
                Action: "SQS:SendMessage",
                Resource: { "Fn::GetAtt": ["EventBridgeQueue", "Arn"] },
              },
            ],
          },
        },
      },

      EventBridgeToSQSRule: {
        Type: "AWS::Events::Rule",
        Properties: {
          Name: "appointment-events-to-sqs",
          EventBusName: "appointment-events",
          EventPattern: {
            source: ["appointments.pe", "appointments.cl"],
          },
          Targets: [
            {
              Arn: { "Fn::GetAtt": ["EventBridgeQueue", "Arn"] },
              Id: "EventBridgeQueueTarget",
            },
          ],
        },
      },
    },
  },
};

module.exports = serverlessConfiguration;
