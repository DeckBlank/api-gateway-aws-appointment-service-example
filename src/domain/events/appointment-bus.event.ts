export interface EventBusService {
  publish(detail: any, source: string, detailType: string): Promise<void>;
}
