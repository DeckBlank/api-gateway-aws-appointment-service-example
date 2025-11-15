import { AnyCountryAppointmentDTO } from "@application/dto/any-country-appointment.dto";
import { EventBusService } from "@domain/events/appointment-bus.event";


export class BusCLAppointmentUseCase {
  constructor(private readonly eventBus: EventBusService) {}

  async execute(data: AnyCountryAppointmentDTO): Promise<void> {
    await this.eventBus.publish(
      data.message,
      "appointments.cl",
      "appointment.created"
    );
  }
}
