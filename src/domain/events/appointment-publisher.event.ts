export interface EventPublisher {
  publishAppointmentCreated(payload: any, countryISO: string): Promise<void>;
}
