import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { getDb } from './config/db.js';
import allocationRoutes from './routes/allocationRoutes.js';
import beneficiaryRoutes from './routes/beneficiaryRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import distributionRoutes from './routes/distributionRoutes.js';
import stockRoutes from './routes/stockRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*'
  })
);
app.use(express.json());

app.get('/api/health', async (req, res) => {
  await getDb();
  res.json({
    status: 'ok',
    service: 'ration-distribution-management-system',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/beneficiaries', beneficiaryRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/allocations', allocationRoutes);
app.use('/api/distributions', distributionRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

getDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database', error);
    process.exit(1);
  });
