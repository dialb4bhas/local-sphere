import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { CreateListingSchema } from '@home-business/shared';
import { getH3Index } from '@home-business/shared';

export async function createListingHandler(
  event: APIGatewayProxyEvent,
  dynamoClient: DynamoDBDocumentClient
): Promise<APIGatewayProxyResult> {
  try {
    const body = JSON.parse(event.body || '{}');
    const validation = CreateListingSchema.safeParse(body);
    
    if (!validation.success) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: 'Validation failed',
          message: validation.error.errors.map(e => e.message).join(', ')
        })
      };
    }

    const { title, description, price, lat, lon, images } = validation.data;
    // generate random listingId
    const listingId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const h3Cell = getH3Index(lat, lon, 9);
    const createdAt = new Date().toISOString();

    const listing = {
      listingId,
      title,
      description,
      price,
      lat,
      lon,
      h3Cell,
      images: images || [],
      createdAt
    };

    await dynamoClient.send(new PutCommand({
      TableName: 'ListingsTable',
      Item: listing
    }));

    return {
      statusCode: 201,
      body: JSON.stringify(listing)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}

export async function getListingsHandler(
  event: APIGatewayProxyEvent,
  dynamoClient: DynamoDBDocumentClient
): Promise<APIGatewayProxyResult> {
  try {
    const { bbox, page = '1' } = event.queryStringParameters || {};
    
    if (!bbox || !isValidBbox(bbox)) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: 'Invalid bbox',
          message: 'bbox must be in format: minLon,minLat,maxLon,maxLat'
        })
      };
    }

    const [minLon, minLat, maxLon, maxLat] = bbox.split(',').map(Number);
    
    // Simple scan for now - in production would use GSI with H3 cells
    const result = await dynamoClient.send(new ScanCommand({
      TableName: 'ListingsTable',
      FilterExpression: 'lat BETWEEN :minLat AND :maxLat AND lon BETWEEN :minLon AND :maxLon',
      ExpressionAttributeValues: {
        ':minLat': minLat,
        ':maxLat': maxLat,
        ':minLon': minLon,
        ':maxLon': maxLon
      }
    }));

    const listings = result.Items || [];
    const pageNum = parseInt(page, 10);

    return {
      statusCode: 200,
      body: JSON.stringify({
        listings,
        page: pageNum,
        totalPages: 1,
        total: listings.length
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
}

function isValidBbox(bbox: string): boolean {
  const coords = bbox.split(',').map(Number);
  return coords.length === 4 && coords.every(coord => !isNaN(coord));
}