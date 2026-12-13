import express from 'express';
import sensors from './data/sensors.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Acoustic Watch API is running' });
});

app.get('/api/sensors', (req, res) => {
  res.json(sensors);
});

app.get('/api/sensors/active', (req, res) => {
  const activeSensors = sensors.filter((item) => item.status === 'active');
  res.json(activeSensors);
});

app.get('/api/sensors/district/:district', (req, res) => {
  const district = req.params.district.toLowerCase();
  const result = sensors.filter((item) => item.district.toLowerCase() === district);

  if (result.length === 0) {
    return res.status(404).json({ message: 'No sensors in this district' });
  }

  res.json(result);
});

app.get('/api/stats', (req, res) => {
  const total = sensors.length;
  const active = sensors.filter((item) => item.status === 'active').length;
  const averageNoise = total
    ? Math.round(sensors.reduce((sum, item) => sum + item.noiseLevel, 0) / total)
    : 0;
  const loudest = sensors.reduce(
    (max, item) => (max === null || item.noiseLevel > max.noiseLevel ? item : max),
    null
  );

  res.json({
    total,
    active,
    inactive: total - active,
    averageNoise,
    loudest
  });
});

app.get('/api/sensors/:id', (req, res) => {
  const sensorId = Number(req.params.id);
  const sensor = sensors.find((item) => item.id === sensorId);

  if (!sensor) {
    return res.status(404).json({ message: 'Sensor not found' });
  }

  res.json(sensor);
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
