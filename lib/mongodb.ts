import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB_NAME ?? 'devtrackr';
const mongoUri: string = uri;

type GlobalMongoCache = {
  client?: MongoClient;
};

const globalForMongo = globalThis as typeof globalThis & { __mongoCache?: GlobalMongoCache };

async function getMongoClient(): Promise<MongoClient> {
  if (!globalForMongo.__mongoCache) {
    globalForMongo.__mongoCache = {};
  }

  if (!globalForMongo.__mongoCache.client) {
    globalForMongo.__mongoCache.client = new MongoClient(mongoUri);
    await globalForMongo.__mongoCache.client.connect();
  }

  return globalForMongo.__mongoCache.client;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  return client.db(dbName);
}
