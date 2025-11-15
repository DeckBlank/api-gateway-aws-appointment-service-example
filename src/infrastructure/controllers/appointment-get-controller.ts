import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { DynamoAppointmentRepository } from "@infrastructure/persistence/appointment-repository.impl";
import { GetAllAppointmentUseCase } from "@application/use-cases/get-all-appointment.usecase";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const repo = new DynamoAppointmentRepository();
  const useCase = new GetAllAppointmentUseCase(repo);

  try {
    const appointments = await useCase.execute({ pathParameters: event.pathParameters as any });

    return {
      statusCode: 200,
      body: JSON.stringify({
        data: appointments,
      }),
    };
  } catch (error: any) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: error.message }),
    };
  }
};
