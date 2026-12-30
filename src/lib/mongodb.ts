import { MongoClient, Db } from "mongodb";

const DB_NAME = "nihonquest";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(
    uri &&
      (uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://")) &&
      !uri.includes("username:password@cluster.mongodb.net")
  );
}

export async function getDb(): Promise<Db | null> {
  if (!isMongoConfigured()) return null;

  if (!global._mongoClientPromise) {
    const client = new MongoClient(process.env.MONGODB_URI!, {
      maxPoolSize: 10,
    });
    global._mongoClientPromise = client.connect();
  }

  const client = await global._mongoClientPromise;
  return client.db(DB_NAME);
}
