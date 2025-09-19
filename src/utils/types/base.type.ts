export enum LoggerType {
  ACTIVITY = 'activity',
  ERROR = 'error',
}

export enum LogFileFolder {
  ACTIVITY = 'activity',
  ERROR = 'error',
}

export enum LogType {
  ERROR = 'error',
  ACTIVITY = 'activity',
}

export enum TimeUnit {
  s = 'seconds',
  m = 'minutes',
  h = 'hours',
  d = 'days',
  w = 'weeks',
  M = 'months',
  y = 'years',
}

export interface LoggerOption {
  dirname: string;
  filename: string;
  level: string;
  [key: string]: unknown;
}

export interface LogFile {
  logType: LogType;
  content: string;
}

export interface LogFileData {
  logType: LogType;
  date: Date;
  fullPath: string;
}

export interface FileLogQueryDto {
  logType?: LogType;
  endDate?: Date;
  startDate?: Date;
  timeUnit?: TimeUnit;
  timeFrame?: number;
}

export interface TimeFrameParams {
  startDate?: Date;
  timeFrame?: number;
  timeUnit?: TimeUnit;
}

export interface ActivityLogData {
  id: string;
  method: string;
  ip: string;
  level: string;
  url: string;
  status: number;
  timestamp: string;
  res: Record<string, any>;
}

export interface ErrorLogData {
  id: string;
  status: number;
  url: string;
  level: string;
  method: string;
  ip: string;
  timestamp: string;
  stack?: string;
  fileName?: string;
  lineNumber?: number;
  columnNumber?: number;
  functionName?: string;
}

export interface StackTraceInfo {
  fileName?: string;
  lineNumber?: number;
  columnNumber?: number;
  functionName?: string;
}
