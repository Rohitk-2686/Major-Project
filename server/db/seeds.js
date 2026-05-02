const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.mongo_uri;

const data = [
  {
    name: "Tesla Inc",
    symbol: "TSLA",
    purchaseDate: "2021-11-25",
    numberOfShares: 2,
    avgPurchasePrice: 1031.56
  },
  {
    name: "Amazon.com Inc",
    symbol: "AMZN",
    purchaseDate: "2021-02-01",
    numberOfShares: 5,
    avgPurchasePrice: 3224.28
  }
];

async function seedDB() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('portfolio');

    await db.collection('shares').deleteMany({});
    await db.collection('shares').insertMany(data);

    console.log("✅ Data inserted successfully");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seedDB();