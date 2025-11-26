const { MongoClient } = require("mongodb");
const { config } = require("../../config");

const uri = `mongodb://${config.database.host}:${config.database.port}`;
const database = config.database.name;
const collectionName = config.database.collection;

async function connect() {
  const client = new MongoClient(uri);
  await client.connect();
  return client;
}

async function insertData(request) {
  const data = request.body;

  const client = await connect();
  try {
    const db = client.db(database);
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(data);
    return result;
  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

async function upsertData(request) {
  const data = request.body;

  const client = await connect();
  try {
    const db = client.db(database);
    const collection = db.collection(collectionName);
    const result = await collection.updateOne(
      { serial: data.serial },
      { $set: data },
      { upsert: true }
    );
    return result;
  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

async function getData() {
  const client = await connect();
  try {
    const db = client.db(database);
    const collection = db.collection(collectionName);
    const results = await collection.find({}).toArray();
    return results;
  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

module.exports = {
  insertData,
  upsertData,
  getData,
};
