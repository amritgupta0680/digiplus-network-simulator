import express from 'express';
import cors from 'cors';
import { initNetwork, simulateStep, getNetworkState } from './simulation/network.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

initNetwork();

app.get('/api/state', (req, res) => {
  res.json(getNetworkState());
});

app.post('/api/simulate', (req, res) => {
  simulateStep();
  res.json({ message: 'Simulation step executed' });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
