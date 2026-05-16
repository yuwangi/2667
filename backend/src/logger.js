import winston from 'winston';
import expressWinston from 'express-winston';

export const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()],
});

export const httpLogger = expressWinston.logger({
  winstonInstance: logger,
  meta: true,
  msg: '{{res.statusCode}} {{req.method}} {{req.url}} {{res.responseTime}}ms',
  expressFormat: false,
  colorize: false,
  ignoreRoute() {
    return false;
  },
});

export const httpErrorLogger = expressWinston.errorLogger({
  winstonInstance: logger,
});

