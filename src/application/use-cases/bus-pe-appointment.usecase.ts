import { EventBusService } from "@domain/events/appointment-bus.event";
import { AnyCountryAppointmentDTO } from "@application/dto/any-country-appointment.dto";

export class BusPEAppointmentUseCase {
  constructor(private readonly eventBus: EventBusService) {}

  async execute(data: AnyCountryAppointmentDTO): Promise<void> {
    await this.eventBus.publish(
      data.message,
      "appointments.pe",
      "appointment.created"
    );
  }
}
