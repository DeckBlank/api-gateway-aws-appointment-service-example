import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { DynamoAppointmentRepository } from "@infrastructure/persistence/appointment-repository.impl";
import { CreateAppointmentUseCase } from "@application/use-cases/create-appointment.usecase";
import { SnsEventPublisher } from "@infrastructure/events/appointment-publisher.event.impl";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const repo = new DynamoAppointmentRepository();
  const eventPublisher = new SnsEventPublisher();
  const useCase = new CreateAppointmentUseCase(repo, eventPublisher);

  try {
    const appointment = await useCase.execute({
      body: JSON.parse(event.body!),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Appointment created",
        data: appointment,
      }),
    };
  } catch (error: any) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: error.message }),
    };
  }
};
