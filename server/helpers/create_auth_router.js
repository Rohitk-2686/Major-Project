const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const createAuthRouter = (usersCollection, jwtSecret) => {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    try {
      const { name, email, password } = req.body || {};

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'name, email and password are required' });
      }

      const normalizedEmail = String(email).trim().toLowerCase();
      const existingUser = await usersCollection.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({ message: 'Email already registered' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = {
        name: String(name).trim(),
        email: normalizedEmail,
        passwordHash,
      };

      const insertResult = await usersCollection.insertOne(newUser);
      const createdUser = (insertResult && insertResult.ops && insertResult.ops[0]) || newUser;

      const token = jwt.sign(
        { userId: String(createdUser._id), email: createdUser.email, name: createdUser.name },
        jwtSecret,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        token,
        user: {
          id: String(createdUser._id),
          name: createdUser.name,
          email: createdUser.email,
        },
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to register user' });
    }
  });

  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body || {};
      if (!email || !password) {
        return res.status(400).json({ message: 'email and password are required' });
      }

      const normalizedEmail = String(email).trim().toLowerCase();
      const user = await usersCollection.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const passwordMatches = await bcrypt.compare(password, user.passwordHash || '');
      if (!passwordMatches) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { userId: String(user._id), email: user.email, name: user.name },
        jwtSecret,
        { expiresIn: '7d' }
      );

      return res.json({
        token,
        user: {
          id: String(user._id),
          name: user.name,
          email: user.email,
        },
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Failed to login' });
    }
  });

  return router;
};

module.exports = createAuthRouter;
