import { Server as HTTPServer } from 'http';
import { Server, Socket } from 'socket.io';
import { matchmaker } from './services/matchmaker';

let io: Server;
const driverSocketMap = new Map<string, string>(); // driverId -> socketId

export function initSockets(server: HTTPServer) {
  io = new Server(server, { cors: { origin: '*' } });

  io.on('connection', (socket: Socket) => {
    console.log('socket connected', socket.id);

    socket.on('driver:register', (payload: { driverId: string }) => {
      if (!payload || !payload.driverId) return;
      driverSocketMap.set(payload.driverId, socket.id);
      console.log('driver registered', payload.driverId, socket.id);
    });

    socket.on('driver:location', (payload) => {
      console.log('driver location', payload);
      // optionally broadcast to ride room
    });

    socket.on('driver:accept', async (data: { driverId: string; rideId: string }) => {
      try {
        console.log('driver accept', data);
        await matchmaker.driverAccept(data.driverId, data.rideId);
      } catch (err) {
        console.error('accept handler error', err);
      }
    });

    socket.on('disconnect', () => {
      // remove any mapping for this socket
      for (const [driverId, sid] of driverSocketMap.entries()) {
        if (sid === socket.id) driverSocketMap.delete(driverId);
      }
      console.log('socket disconnect', socket.id);
    });
  });

  matchmaker.setIo(() => io, (driverId) => driverSocketMap.get(driverId));
}

export function getIO() {
  if (!io) throw new Error('Socket.io not initialized');
  return io;
}
