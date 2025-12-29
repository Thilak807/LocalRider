import dotenv from 'dotenv';
dotenv.config();
import http from 'http';
import mongoose from 'mongoose';
import { createServer } from 'http';
import { app } from './app';
import { initSockets } from './sockets';

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/localrider';

async function start() {
  try {
    await mongoose.connect(MONGO);
    console.log('MongoDB connected');

    const server = createServer(app);
    initSockets(server);

    server.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
}

start();
