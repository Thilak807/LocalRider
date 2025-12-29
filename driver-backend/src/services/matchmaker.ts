import { EventEmitter } from 'events';
import { getIO } from '../sockets';
import Ride from '../models/Ride';

type IoGetter = () => any;
type SocketLookup = (driverId: string) => string | undefined;

class Matchmaker extends EventEmitter {
  private pending = new Map<string, { timeout: NodeJS.Timeout; resolved: boolean }>();
  private getIo: IoGetter | null = null;
  private socketLookup: SocketLookup | null = null;

  setIo(getIo: IoGetter, lookup: SocketLookup) {
    this.getIo = getIo;
    this.socketLookup = lookup;
  }

  async requestDriversForRide(rideId: string, payload: any, timeoutMs = 15000) {
    if (!this.getIo) throw new Error('IO not configured');
    const io = this.getIo();

    // Broadcast request to all connected drivers
    io.emit('ride:request', { rideId, payload });

    return new Promise<{ assigned?: string }>((resolve) => {
      const t = setTimeout(() => {
        const p = this.pending.get(rideId);
        if (!p || p.resolved) return;
        p.resolved = true;
        this.pending.delete(rideId);
        resolve({});
      }, timeoutMs);

      this.pending.set(rideId, { timeout: t, resolved: false });
    });
  }

  async driverAccept(driverId: string, rideId: string) {
    const p = this.pending.get(rideId);
    if (!p) {
      // maybe late accept, ignore
      console.log('no pending request for', rideId);
      return;
    }
    if (p.resolved) return;

    // mark resolved
    p.resolved = true;
    clearTimeout(p.timeout);
    this.pending.delete(rideId);

    // update ride in DB atomically - simple approach
    const ride = await Ride.findById(rideId);
    if (!ride) {
      console.warn('ride not found', rideId);
      return;
    }
    if (ride.riderId) {
      console.warn('ride already assigned', rideId);
      return;
    }

    ride.riderId = driverId as any;
    ride.status = 'assigned';
    await ride.save();

    // notify driver socket
    if (this.socketLookup) {
      const sid = this.socketLookup(driverId);
      if (sid && this.getIo) {
        const io = this.getIo();
        io.to(sid).emit('ride:assigned', { rideId, ride });
      }
    }

    // emit to general channel for user or admin if needed
    if (this.getIo) {
      const io = this.getIo();
      io.emit('ride:updated', { rideId, ride });
    }

    return { assigned: driverId };
  }
}

export const matchmaker = new Matchmaker();
