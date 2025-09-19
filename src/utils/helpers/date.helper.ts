import { TimeFrameParams, TimeUnit } from '../types/base.type';

export const compareDates = (date1: Date, date2: Date): number => {
  const time1 = date1.getTime();
  const time2 = date2.getTime();

  if (time1 < time2) return -1;
  if (time1 > time2) return 1;
  return 0;
};

export const calculateTimeFrame = ({
  startDate,
  timeFrame = 1,
  timeUnit = TimeUnit.d,
}: TimeFrameParams): [Date, Date] => {
  const finalDate = startDate ? new Date(startDate) : new Date();
  const initialDate = new Date(finalDate);

  switch (timeUnit) {
    case TimeUnit.s:
      initialDate.setSeconds(initialDate.getSeconds() - timeFrame);
      break;
    case TimeUnit.m:
      initialDate.setMinutes(initialDate.getMinutes() - timeFrame);
      break;
    case TimeUnit.h:
      initialDate.setHours(initialDate.getHours() - timeFrame);
      break;
    case TimeUnit.d:
      initialDate.setDate(initialDate.getDate() - timeFrame);
      break;
    case TimeUnit.w:
      initialDate.setDate(initialDate.getDate() - timeFrame * 7);
      break;
    case TimeUnit.M:
      initialDate.setMonth(initialDate.getMonth() - timeFrame);
      break;
    case TimeUnit.y:
      initialDate.setFullYear(initialDate.getFullYear() - timeFrame);
      break;
    default:
      initialDate.setDate(initialDate.getDate() - timeFrame);
  }

  return [initialDate, finalDate];
};
