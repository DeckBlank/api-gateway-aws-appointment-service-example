import { AppointmentRepository } from "@domain/repositories/appointment.repository";
import { UpdateStatusAppointmentDTO } from "@application/dto/update-status-appointment.dto";



export class CompleteAppointmentUseCase {
  constructor(private repository: AppointmentRepository) {}

  async execute(data: UpdateStatusAppointmentDTO): Promise<void> {
    const { insuredId, scheduleId } = data;
    const appointment = await this.repository.findById(insuredId, scheduleId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    if (!data.insuredId || !data.scheduleId) {
      throw new Error("Missing required fields: insuredId or scheduleId");
    }
    appointment.completed();
    await this.repository.updateStatus(appointment);
  }
}
