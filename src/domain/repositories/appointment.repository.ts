import { Appointment } from "@domain/entities/appointment.entity";

export interface AppointmentRepository {
  save(appointment: Appointment): Promise<void>;
  findAll(insuredId: string): Promise<Appointment[]>;
  findById(insuredId: string, scheduleId: number): Promise<Appointment | null>;
  updateStatus(appointment: Appointment): Promise<void>;
}
