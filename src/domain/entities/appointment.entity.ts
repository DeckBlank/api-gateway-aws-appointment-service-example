interface IAppointment {
  insuredId: string;
  scheduleId: number;
  countryISO: string;
  createdAt?: Date;
}

export class Appointment implements IAppointment {
  private static readonly PENDING = "PENDING" as const;
  private static readonly COMPLETED = "COMPLETED" as const;

  public status: typeof Appointment.PENDING | typeof Appointment.COMPLETED;
  public updatedAt?: Date;
  public insuredId: string;
  public scheduleId: number;
  public countryISO: string;
  public createdAt: Date;

  constructor({ insuredId, scheduleId, countryISO, createdAt }: IAppointment) {
    if (!insuredId.trim()) throw new Error("insuredId is required");
    if (scheduleId <= 0) throw new Error("scheduleId must be positive");
    if (!["PE", "CL"].includes(countryISO))
      throw new Error("countryISO must be PE or CL");

    this.status = Appointment.PENDING;
    this.updatedAt = undefined;
    this.insuredId = insuredId;
    this.scheduleId = scheduleId;
    this.countryISO = countryISO;
    this.createdAt = createdAt || new Date();
  }

  completed(): void {
    this.status = Appointment.COMPLETED;
    this.updatedAt = new Date();
  }

  created(): void {
    this.status = Appointment.PENDING;
    this.createdAt = new Date();
  }

}
