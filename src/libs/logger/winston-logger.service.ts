import * as Winston from 'winston';
// import * as DailyRotateFile from 'winston-daily-rotate-file';
import DailyRotateFile from 'winston-daily-rotate-file';

import {
  calculateTimeFrame,
  compareDates,
} from '../../utils/helpers/date.helper';
import {
  getFullPath,
  readFileContent,
  readFileNamesInFolder,
} from '../../utils/helpers/file.helper';
import formatLogFiles from '../../utils/helpers/formmater.helper';
import { parseLogFile } from '../../utils/helpers/parser.helper';
import {
  FileLogQueryDto,
  LogFile,
  LogFileData,
  LogFileFolder,
  LoggerType,
  LogType,
  TimeUnit,
} from '../../utils/types/base.type';
import { LoggerStrategy } from './interfaces/logger-strategy.interface';

export class WinstonLoggerService {
  private strategy: LoggerStrategy | null = null;
  private logger: Winston.Logger | null = null;
  private loggerType: LoggerType | null = null;

  configure(strategy: LoggerStrategy) {
    this.strategy = strategy;
    this.loggerType = this.strategy.getLoggerType();

    const config = this.strategy.getLoggerConfig();

    this.logger = Winston.createLogger({
      format: Winston.format.combine(
        Winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        Winston.format.json()
      ),
      transports: [
        new DailyRotateFile({
          datePattern: 'YYYY-MM-DD',
          maxSize: '20mb',
          maxFiles: '14d',
          ...config,
        } as DailyRotateFile.DailyRotateFileTransportOptions),
      ],
    });

    if (process.env.NODE_ENV !== 'production') {
      const consoleTransport = new Winston.transports.Console({
        format: Winston.format.combine(
          Winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
          Winston.format.simple(),
          Winston.format.colorize()
        ),
      });
      this.logger.add(consoleTransport);
    }
  }

  log(message: string, metadata?: Record<string, unknown>) {
    if (!this.logger) throw new Error('Logger not configured');
    this.logger.info(message, metadata);
  }

  error(message: string, metadata?: Record<string, unknown>) {
    if (!this.logger) throw new Error('Logger not configured');
    this.logger.error(message, metadata);
  }

  warn(message: string, metadata?: Record<string, unknown>) {
    if (!this.logger) throw new Error('Logger not configured');
    this.logger.warn(message, metadata);
  }

  debug(message: string, metadata?: Record<string, unknown>) {
    if (!this.logger) throw new Error('Logger not configured');
    this.logger.debug(message, metadata);
  }

  verbose(message: string, metadata?: Record<string, unknown>) {
    if (!this.logger) throw new Error('Logger not configured');
    this.logger.verbose(message, metadata);
  }

  async getFileLogs(query: FileLogQueryDto) {
    if (query.logType) return this.readLogFile(query);

    return [
      {
        logType: LogType.ERROR,
        logs: await this.readLogFile({ ...query, logType: LogType.ERROR }),
      },
      {
        logType: LogType.ACTIVITY,
        logs: await this.readLogFile({ ...query, logType: LogType.ACTIVITY }),
      },
    ];
  }

  async readLogFile({
    logType = LogType.ERROR,
    endDate,
    startDate,
    timeUnit = TimeUnit.d,
    timeFrame = 1,
  }: FileLogQueryDto) {
    const folderName =
      LogFileFolder[logType == LogType.ERROR ? 'ERROR' : 'ACTIVITY'];

    let logFileDatas: LogFileData[] = [];
    let [initialDate, finalDate] = [new Date(), new Date()];

    if (!endDate) {
      [initialDate, finalDate] = calculateTimeFrame({
        startDate,
        timeFrame,
        timeUnit,
      });
    }

    const logFolderPath = getFullPath({
      filePath: `/logs/${folderName}`,
    });

    const logFileNames = await readFileNamesInFolder({
      folderPath: logFolderPath,
    });

    logFileDatas.push(
      ...formatLogFiles({
        logType,
        fileNames: logFileNames,
        folderPath: logFolderPath,
      })
    );

    logFileDatas = logFileDatas
      .filter((logFileData) => {
        const startDateComparison = compareDates(initialDate, logFileData.date);
        const endDateComparison = compareDates(finalDate, logFileData.date);

        return (
          (startDateComparison === 1 || startDateComparison === 0) &&
          (endDateComparison === 1 || endDateComparison === 0)
        );
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const rawLogs: LogFile[] = await Promise.all(
      logFileDatas.map(async (logFileData) => ({
        logType: logFileData.logType,
        content: await readFileContent({ filePath: logFileData.fullPath }),
      }))
    );

    const logs = rawLogs
      .filter((rawLog) => rawLog.content.trim() !== '')
      .map((rawLog) => parseLogFile(rawLog))
      .flat();

    return logs;
  }
}
