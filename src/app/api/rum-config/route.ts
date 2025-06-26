import { NextResponse } from 'next/server';

export async function GET() {
  const config = {
    cluster: process.env.GROUNDCOVER_CLUSTER || '',
    environment: process.env.GROUNDCOVER_ENVIRONMENT || '',
    appId: 'playground',
    dsn: process.env.GROUNDCOVER_DSN || '',
    apiKey: process.env.GROUNDCOVER_API_KEY || '',
    options: {
      batchSize: 50,
      batchTimeout: 30,
    },
  };

  return NextResponse.json(config);
}
