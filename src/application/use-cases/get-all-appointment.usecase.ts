import { Appointment } from "@domain/entities/appointment.entity";
import Ajv from "ajv";

import { AppointmentRepository } from "@domain/repositories/appointment.repository";
import { GetAllAppointmentSchema } from "@application/validation/get-all-appointment.schema";
import { GetAllAppointmentsDTO } from "@application/dto/get-all-appointment.dto";

export class GetAllAppointmentUseCase {
  private validate;

  constructor(
    private repository: AppointmentRepository
  ) {
    const ajv = new Ajv();
    this.validate = ajv.compile(GetAllAppointmentSchema);
  }

  async execute(data: GetAllAppointmentsDTO): Promise<Appointment[]> {
    const valid = this.validate(data);

    if (!valid) {      
      const messages = this.validate.errors
        ?.map((err) => {
          return `${
            err.instancePath.replace("/", "") || err.params.missingProperty
          } ${err.message}`;
        })
        .join(", ");

      throw new Error(`Invalid appointment: ${messages}`);
    }

    return this.repository.findAll(data.pathParameters.insuredId);
  }
}
