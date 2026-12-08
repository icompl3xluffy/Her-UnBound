import 'dotenv/config';
import express from 'express';
import db from './config/connection.js';
import cors from "cors"
import userRoutes from './routes/userRoutes.js';
import journalRoutes from './routes/journalRoutes.js'
import journeyRoutes from './routes/journeyRoutes.js'
import tinyActionRoutes from './routes/tinyActionRoutes.js'


const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(cors())
app.use('/api/users', userRoutes);
app.use('/api/journeys', journeyRoutes);
app.use('/api/journal',journalRoutes);
app.use('/api', tinyActionRoutes);


db.once('open', () => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
db.on('error', (err) => console.error(err));