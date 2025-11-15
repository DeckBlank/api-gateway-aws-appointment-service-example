export interface CreateAppointmentDTO {
  body: {
    insuredId: string;
    scheduleId: number;
    countryISO: string;
  };
}