import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";
import { EventPublisher } from "@domain/events/appointment-publisher.event";

export class SnsEventPublisher implements EventPublisher {
  private sns = new SNSClient({ region: process.env.AWS_REGION || "us-east-1" });
  private topicArn = process.env.TOPIC_ARN!;

  async publishAppointmentCreated(payload: any, countryISO: string): Promise<void> {
    try {
      await this.sns.send(
        new PublishCommand({
          TopicArn: this.topicArn,
          Message: JSON.stringify(payload),
          MessageAttributes: {
            countryISO: {
              DataType: "String",
              StringValue: countryISO,
            },
          },
        })
      );
    } catch (err) {
      console.error("SNS Publish Error:", err);
      throw err;
    }
  }
}
