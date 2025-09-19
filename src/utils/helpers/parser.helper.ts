import { LogFile } from '../types/base.type';

export interface ParsedLog {
  timestamp: string;
  level: string;
  message: string;
  metadata?: Record<string, unknown>;
}

export const parseLogFile = (logFile: LogFile): ParsedLog[] => {
  const logs: ParsedLog[] = [];
  const lines: string[] = logFile.content
    .split('\n')
    .filter((line) => line.trim());

  for (const line of lines) {
    /* eslint-disable */
    try {
      const log: ParsedLog = JSON.parse(line);
      logs.push({
        timestamp: log.timestamp,
        level: log.level,
        message: log.message,
        metadata: log.metadata,
      });
    } catch (error) {
      // Skip invalid JSON lines
      /* eslint-disable */
      continue;
    }
  }

  return logs;
};

export interface StackTraceInfo {
  fileName?: string;
  lineNumber?: number;
  columnNumber?: number;
  functionName?: string;
}

export const parseStackTrace = (stack: string): StackTraceInfo => {
  if (!stack) return {};

  try {
    // Get the first line of the stack trace that contains file information
    const stackLines = stack.split('\n');
    const relevantLine = stackLines.find(
      (line) =>
        line.includes('at ') &&
        !line.includes('node:internal') &&
        !line.includes('node_modules')
    );

    if (!relevantLine) return {};

    // Parse the stack trace line
    const match = relevantLine.match(/at\s+(.+?)\s+\(?(.+?):(\d+):(\d+)\)?$/);
    if (match) {
      return {
        functionName: match[1] || 'anonymous',
        fileName: match[2],
        lineNumber: parseInt(match[3] || '', 10),
        columnNumber: parseInt(match[4] || '', 10),
      };
    }

    // Alternative pattern for some stack traces
    const altMatch = relevantLine.match(/at\s+(.+?):(\d+):(\d+)$/);
    if (altMatch) {
      return {
        fileName: altMatch[1],
        lineNumber: parseInt(altMatch[2] || '', 10),
        columnNumber: parseInt(altMatch[3] || '', 10),
        functionName: 'anonymous',
      };
    }

    return {};
  } catch (error) {
    return {};
  }
};
