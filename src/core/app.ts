import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { createActivityInterceptor, createErrorFilter } from '../middleware';
import { setupSwagger } from '../utils/helpers/swagger.hleper';
import { createBot } from './bot';

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));

app.use(createActivityInterceptor());
app.use(createErrorFilter());

const BOT_TOKEN =
  process.env.BOT_TOKEN || '7695220291:AAGiBMb9_DvTUNnJ1peOZtwLm5aJAcrZK_I';

setupSwagger(app);

// bot initailization
const bot = createBot(BOT_TOKEN);
bot.launch(app);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default app;
