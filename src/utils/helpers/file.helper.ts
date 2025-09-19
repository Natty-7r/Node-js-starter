import * as fs from 'fs/promises';
import * as path from 'path';
import { logger } from '../../libs/logger';
export const getFullPath = ({ filePath }: { filePath: string }): string =>
  path.join(process.cwd(), filePath);

export const readFileContent = async ({
  filePath,
}: {
  filePath: string;
}): Promise<string> => {
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    /*eslint-disable */
    logger.error('unable to read file content', error as any);
     
    return '';
  }
};

export const readFileNamesInFolder = async ({
  folderPath,
}: {
  folderPath: string;
}): Promise<string[]> => {
  try {
    const files = await fs.readdir(folderPath);
    return files;
  } catch (error) {
    /*eslint-disable */
    logger.error('unable to read file folder', error as any);
     
    return [];
  }
};
