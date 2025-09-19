import { FileLogQueryDto } from '../../utils/types/base.type';
import { ActivityLoggerStrategy } from './strategies/activity-logger.strategy';
import { ErrorLoggerStrategy } from './strategies/error-logger.strategy';
import { WinstonLoggerService } from './winston-logger.service';

export class LoggerService {
  private readonly activityLoggerStrategy: ActivityLoggerStrategy;
  private readonly errorLoggerStrategy: ErrorLoggerStrategy;
  private readonly winstonLoggerService: WinstonLoggerService;

  constructor() {
    this.activityLoggerStrategy = new ActivityLoggerStrategy();
    this.errorLoggerStrategy = new ErrorLoggerStrategy();
    this.winstonLoggerService = new WinstonLoggerService();
  }

  async getFileLogs(params: FileLogQueryDto) {
    return this.winstonLoggerService.getFileLogs(params);
  }

  log(message: string, metadata?: Record<string, unknown>) {
    this.winstonLoggerService.configure(this.activityLoggerStrategy);
    this.winstonLoggerService.log(message, metadata);
  }

  error(message: string, metadata?: Record<string, unknown>) {
    this.winstonLoggerService.configure(this.errorLoggerStrategy);
    this.winstonLoggerService.error(message, metadata);
  }

  warn(message: string, metadata?: Record<string, unknown>) {
    this.winstonLoggerService.configure(this.activityLoggerStrategy);
    this.winstonLoggerService.warn(message, metadata);
  }

  debug(message: string, metadata?: Record<string, unknown>) {
    this.winstonLoggerService.configure(this.activityLoggerStrategy);
    this.winstonLoggerService.debug(message, metadata);
  }

  verbose(message: string, metadata?: Record<string, unknown>) {
    this.winstonLoggerService.configure(this.activityLoggerStrategy);
    this.winstonLoggerService.verbose(message, metadata);
  }
}

export const logger = new LoggerService();
