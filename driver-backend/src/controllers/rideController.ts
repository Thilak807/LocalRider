import { Request, Response } from 'express';
import Ride from '../models/Ride';
import { matchmaker } from '../services/matchmaker';

export async function createRide(req: Request, res: Response) {
  const { pickup, dropoff } = req.body;
  if (!pickup || !dropoff) return res.status(400).json({ success: false, message: 'pickup and dropoff required' });
  const ride = await Ride.create({ pickup, dropoff, status: 'pending' });

  // trigger matchmaker to request drivers
  matchmaker.requestDriversForRide(ride.id, { pickup, dropoff }).then((result) => {
    if (result && (result as any).assigned) {
      console.log('ride assigned to', (result as any).assigned);
    } else {
      console.log('no drivers accepted for ride', ride.id);
    }
  }).catch((err) => console.error('matchmaker error', err));

  return res.status(201).json({ success: true, rideId: ride.id });
}

export async function getRide(req: Request, res: Response) {
  const { id } = req.params;
  const ride = await Ride.findById(id);
  if (!ride) return res.status(404).json({ success: false });
  return res.json({ success: true, ride });
}
