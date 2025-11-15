import { SQSEvent } from "aws-lambda";


import { DynamoAppointmentRepository } from "@infrastructure/persistence/appointment-repository.impl";
import { CompleteAppointmentUseCase } from "@application/use-cases/complete-status-appointment.usecase";

const repo = new DynamoAppointmentRepository();
const useCase = new CompleteAppointmentUseCase(repo);

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    const msg = JSON.parse(record.body);
    const message = JSON.parse(msg.detail.Message);

    await useCase.execute(message);

    console.log(`✅ Appointment ${message.insuredId}/${message.scheduleId} updated to completed`);
  }
};
