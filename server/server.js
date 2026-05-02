const express = require('express');
const app = express();
const { MongoClient, ObjectID } = require('mongodb');
const createRouter = require('./helpers/create_router');
const createAuthRouter = require('./helpers/create_auth_router');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

app.use(cors());
app.use(express.json());

const createInMemoryCollection = () => {
  const docs = [];

  return {
    find: () => ({
      toArray: () => Promise.resolve([...docs]),
    }),

    findOne: (query) => {
      const doc = docs.find((d) => {
        if (!query) return false;
        return Object.entries(query).every(([key, value]) => String(d[key]) === String(value));
      }) || null;
      return Promise.resolve(doc);
    },

    insertOne: (newDoc) => {
      const doc = { ...newDoc, _id: new ObjectID() };
      docs.push(doc);
      // Match older mongodb driver result shape used in create_router.js
      return Promise.resolve({ ops: [doc], insertedId: doc._id });
    },

    deleteOne: (query) => {
      const targetId = query && query._id ? String(query._id) : null;
      const idx = docs.findIndex((d) => String(d._id) === targetId);
      const deletedCount = idx >= 0 ? 1 : 0;
      if (idx >= 0) docs.splice(idx, 1);
      return Promise.resolve({ deletedCount });
    },

    updateOne: (query, update) => {
      const targetId = query && query._id ? String(query._id) : null;
      const idx = docs.findIndex((d) => String(d._id) === targetId);
      if (idx < 0) return Promise.resolve({ matchedCount: 0, modifiedCount: 0 });

      const patch = update && update.$set ? update.$set : {};
      docs[idx] = { ...docs[idx], ...patch };
      return Promise.resolve({ matchedCount: 1, modifiedCount: 1 });
    },
  };
};

const start = async () => {
  let sharesCollection;
  let usersCollection;
  const uri = process.env.mongo_uri;
  const jwtSecret = process.env.JWT_SECRET || 'swing-trading-dev-secret';

  if (uri) {
    try {
      const client = await MongoClient.connect(uri, {
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000,
      });
      const db = client.db('portfolio');
      sharesCollection = db.collection('shares');
      usersCollection = db.collection('users');
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('MongoDB connection failed, using in-memory store:', err.message);
      sharesCollection = createInMemoryCollection();
      usersCollection = createInMemoryCollection();
    }
  } else {
    console.warn('No mongo_uri set, using in-memory store');
    sharesCollection = createInMemoryCollection();
    usersCollection = createInMemoryCollection();
  }

  const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return res.status(401).json({ message: 'Missing authentication token' });
    }

    try {
      req.user = jwt.verify(token, jwtSecret);
      return next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  };

  const sharesRouter = createRouter(sharesCollection);
  const authRouter = createAuthRouter(usersCollection, jwtSecret);
  app.use('/api/auth', authRouter);
  app.use('/api/shares', requireAuth, sharesRouter);

  app.listen(5000, function () {
    console.log(`Listening on port ${this.address().port}`);
  });
};

start().catch((err) => {
  console.error('Server failed to start:', err);
  process.exitCode = 1;
});
