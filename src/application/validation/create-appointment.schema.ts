export const createAppointmentSchema = {
  type: "object",
  properties: {
    body: {
      type: "object",
      properties: {
        insuredId: { type: "string" },
        scheduleId: { type: "number" },
        countryISO: { type: "string", enum: ["PE", "CL"] },
      },
      additionalProperties: false,
      required: ["insuredId", "scheduleId", "countryISO"],
    },
  },
  required: ["body"],
  additionalProperties: true,
};
