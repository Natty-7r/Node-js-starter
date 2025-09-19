import * as path from 'path';
import { LogFileData, LogType } from '../types/base.type';

export interface FormatLogFilesParams {
  logType: LogType;
  fileNames: string[];
  folderPath?: string;
}

const formatLogFiles = ({
  logType,
  fileNames,
  folderPath = '',
}: FormatLogFilesParams): LogFileData[] => {
  const logFileDatas: LogFileData[] = [];

  for (const fileName of fileNames) {
    if (!fileName.endsWith('.log')) continue;

    const dateString = fileName.split('_')[0];
    const date = new Date(dateString as string);

    if (isNaN(date.getTime())) continue;

    const fullPath = folderPath ? path.join(folderPath, fileName) : fileName;

    logFileDatas.push({
      logType,
      date,
      fullPath,
    });
  }

  return logFileDatas;
};

export default formatLogFiles;
