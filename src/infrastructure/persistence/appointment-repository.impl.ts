import { DynamoDB } from "aws-sdk";
import { Appointment } from "@domain/entities/appointment.entity";
import { AppointmentRepository } from "@domain/repositories/appointment.repository";

export class DynamoAppointmentRepository implements AppointmentRepository {
  private db = new DynamoDB.DocumentClient();
  private table = process.env.TABLE_NAME!;

  async save(appointment: Appointment): Promise<void> {
    await this.db
      .put({
        TableName: this.table,
        Item: {
          ...appointment,
          createdAt: appointment.createdAt.toISOString(),
        },
      })
      .promise();
  }

  async findAll(insuredId: string): Promise<Appointment[]> {
    const result = await this.db
      .query({
        TableName: this.table,
        KeyConditionExpression: "insuredId = :id",
        ExpressionAttributeValues: {
          ":id": insuredId,
        },
      })
      .promise();

    if (!result.Items || result.Items.length === 0) {
      return [];
    }
    return result.Items as Appointment[];
  }

  async findById(insuredId: string, scheduleId: number): Promise<Appointment | null> {
    const result = await this.db
      .get({
        TableName: this.table,
        Key: { insuredId, scheduleId },
      })
      .promise();

    if (!result.Item) return null;

    return new Appointment({
      insuredId: result.Item.insuredId,
      scheduleId: result.Item.scheduleId,
      countryISO: result.Item.countryISO,
      createdAt: new Date(result.Item.createdAt),
    });
  }

  async updateStatus(appointment: Appointment): Promise<void> {
    await this.db
      .update({
        TableName: this.table,
        Key: {
          insuredId: appointment.insuredId,
          scheduleId: appointment.scheduleId,
        },
        UpdateExpression: "SET #s = :s, updatedAt = :u",
        ExpressionAttributeNames: { "#s": "status" },
        ExpressionAttributeValues: {
          ":s": appointment.status,
          ":u": appointment.updatedAt?.toISOString(),
        },
      })
      .promise();
  }
}
