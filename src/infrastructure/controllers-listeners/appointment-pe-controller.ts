import { SQSEvent } from "aws-lambda";
import { BusPEAppointmentUseCase } from "@application/use-cases/bus-pe-appointment.usecase";
import { EventBridgeBusService } from "@infrastructure/events/appointment-bus.event.impl";

const eventBus = new EventBridgeBusService();
const useCase = new BusPEAppointmentUseCase(eventBus);

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    const msg = JSON.parse(record.body);

    console.log("📩 Received PE message:", msg);

    await useCase.execute({ message: msg });

    console.log("📤 Sent to EventBridge (PE)");
  }
};
