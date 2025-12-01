import { DynamoDBDocumentClient, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { getH3Ring } from '@home-business/shared';
import { Device } from '@home-business/shared';

export async function findNearbyDevices(
  lat: number,
  lon: number,
  radiusKm: number,
  dynamoClient: DynamoDBDocumentClient
): Promise<Device[]> {
  try {
    const h3Cells = getH3Ring(lat, lon, radiusKm, 9);
    
    // Query devices in parallel for all H3 cells in the ring
    const queryPromises = h3Cells.map(h3Cell =>
      dynamoClient.send(new QueryCommand({
        TableName: 'DeviceTable',
        IndexName: 'H3CellIndex',
        KeyConditionExpression: 'h3Cell = :h3Cell',
        ExpressionAttributeValues: {
          ':h3Cell': h3Cell
        }
      }))
    );

    const results = await Promise.all(queryPromises);
    
    // Flatten results and remove duplicates
    const devices: Device[] = [];
    const seenDevices = new Set<string>();
    
    for (const result of results) {
      if (result.Items) {
        for (const item of result.Items) {
          if (!seenDevices.has(item.deviceId)) {
            seenDevices.add(item.deviceId);
            devices.push(item as Device);
          }
        }
      }
    }
    
    return devices;
  } catch (error) {
    console.error('Error finding nearby devices:', error);
    return [];
  }
}