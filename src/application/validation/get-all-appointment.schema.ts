export const GetAllAppointmentSchema = {
  type: "object",
  properties: {
    pathParameters: {
      type: "object",
      properties: {
        insuredId: { type: "string", minLength: 2 },
      },
      required: ["insuredId"],
      additionalProperties: false,
    },
  },
  required: ["pathParameters"],
  additionalProperties: true,
};
