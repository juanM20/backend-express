import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import profileRoutes from './routes/profileRoutes.js';

console.log('Starting app (top of module)');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/profile', profileRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});