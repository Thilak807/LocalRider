import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import ridersRouter from './routes/riders';
import usersRouter from './routes/users';
import authRouter from './routes/auth';
import bookingsRouter from './routes/bookings';
import paymentsRouter from './routes/payments';

export const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/riders', ridersRouter);
app.use('/api/users', usersRouter);
app.use('/api/auth', authRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/payments', paymentsRouter);

app.get('/api/healthz', (_req, res) => res.json({ ok: true }));
