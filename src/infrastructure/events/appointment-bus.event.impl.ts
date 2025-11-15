import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";
import { EventBusService } from "@domain/events/appointment-bus.event";


export class EventBridgeBusService implements EventBusService {
  private client = new EventBridgeClient({ region: process.env.AWS_REGION || "us-east-1" });

  async publish(detail: any, source: string, detailType: string): Promise<void> {
    await this.client.send(
      new PutEventsCommand({
        Entries: [
          {
            Source: source,
            DetailType: detailType,
            Detail: JSON.stringify(detail),
            EventBusName: process.env.EVENT_BUS_NAME!,
          },
        ],
      })
    );
  }
}
