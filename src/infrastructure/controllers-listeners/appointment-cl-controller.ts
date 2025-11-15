import { SQSEvent } from "aws-lambda";
import { BusCLAppointmentUseCase } from "@application/use-cases/bus-cl-appointment.usecase";
import { EventBridgeBusService } from "@infrastructure/events/appointment-bus.event.impl";

const eventBus = new EventBridgeBusService();
const useCase = new BusCLAppointmentUseCase(eventBus);

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    const msg = JSON.parse(record.body);

    console.log("📩 Received CL message:", msg);

    await useCase.execute({ message: msg });

    console.log("📤 Sent to EventBridge (CL)");
  }
};
