import { Request, Response } from 'express';
import { matchmaker } from '../services/matchmaker';
import Ride from '../models/Ride';
import Driver from '../models/Driver';
import { AuthRequest } from '../middleware/auth';

export async function acceptAssignment(req: AuthRequest, res: Response) {
  const driverId = req.auth?.sub;
  const { rideId } = req.body;
  if (!driverId) return res.status(401).json({ success: false });
  if (!rideId) return res.status(400).json({ success: false, message: 'rideId required' });

  try {
    const result = await matchmaker.driverAccept(driverId, rideId);
    if ((result as any)?.assigned) return res.json({ success: true, rideId, assignedTo: driverId });
    return res.status(400).json({ success: false, message: 'could not assign' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false });
  }
}

export async function postLocation(req: AuthRequest, res: Response) {
  const driverId = req.auth?.sub;
  const { rideId, location } = req.body;
  if (!driverId) return res.status(401).json({ success: false });
  if (!rideId || !location) return res.status(400).json({ success: false, message: 'rideId and location required' });

  // simple: update ride's last location and broadcast
  const ride = await Ride.findById(rideId);
  if (!ride) return res.status(404).json({ success: false });

  // emit via sockets
  try {
    const io = require('../sockets').getIO();
    io.emit('ride:location', { rideId, driverId, location });
  } catch (err) {
    // ignore if sockets not initialized
  }

  return res.json({ ok: true });
}
