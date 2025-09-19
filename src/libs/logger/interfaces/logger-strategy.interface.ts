import { LoggerType } from '../../../utils/types/base.type';

export interface LoggerStrategy {
  getLoggerConfig(): Record<string, unknown>;
  getLoggerType(): LoggerType;
}
