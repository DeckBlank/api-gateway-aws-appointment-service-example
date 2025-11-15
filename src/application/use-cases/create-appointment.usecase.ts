import { Appointment } from "@domain/entities/appointment.entity";
import { CreateAppointmentDTO } from "@application/dto/create-appointment.dto";
import Ajv from "ajv";
import { createAppointmentSchema } from "@application/validation/create-appointment.schema";
import { AppointmentRepository } from "@domain/repositories/appointment.repository";
import { EventPublisher } from "@domain/events/appointment-publisher.event";

export class CreateAppointmentUseCase {
  private validate;

  constructor(
    private repository: AppointmentRepository,
    private eventPublisher: EventPublisher
  ) {
    const ajv = new Ajv();
    this.validate = ajv.compile(createAppointmentSchema);
  }

  async execute(data: CreateAppointmentDTO): Promise<Appointment> {
    const valid = this.validate(data);

    if (!valid) {
      const messages = this.validate.errors
        ?.map((err) => {
          return `${
            err.instancePath.replace("/", "") || err.params.missingProperty
          } ${err.message}`;
        })
        .join(", ");

      throw new Error(`Invalid appointment payload: ${messages}`);
    }

    const appointment = new Appointment(data.body);
    appointment.created();
    await this.repository.save(appointment);

    await this.eventPublisher.publishAppointmentCreated(
      appointment,
      appointment.countryISO
    );

    return appointment;
  }
}
