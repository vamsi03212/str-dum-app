import { ShopAvailability } from '../types/explore';

export const formatAvailabilityMessage = (availabilities: ShopAvailability[]): string => {
  if (!availabilities || availabilities.length === 0) {
    return 'Availability not set';
  }

  const openDays = availabilities
    .filter((a) => a.isOpen)
    .map((a) => a.dayOfWeek);

  if (openDays.length === 0) {
    return 'Currently closed';
  }

  if (openDays.length === 7) {
    return 'Available Daily';
  }

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const shortDays = {
    Monday: 'Mon',
    Tuesday: 'Tue',
    Wednesday: 'Wed',
    Thursday: 'Thu',
    Friday: 'Fri',
    Saturday: 'Sat',
    Sunday: 'Sun',
  };

  // Sort open days by week order
  const sortedOpenDays = openDays.sort((a, b) => weekDays.indexOf(a) - weekDays.indexOf(b));

  // Check for range (e.g. Mon - Fri)
  const isContinuous = sortedOpenDays.every((day, index) => {
    if (index === 0) return true;
    const prevDayIdx = weekDays.indexOf(sortedOpenDays[index - 1]);
    const currentDayIdx = weekDays.indexOf(day);
    return currentDayIdx === prevDayIdx + 1;
  });

  if (isContinuous && sortedOpenDays.length >= 4) {
    return `Available ${shortDays[sortedOpenDays[0] as keyof typeof shortDays]} - ${shortDays[sortedOpenDays[sortedOpenDays.length - 1] as keyof typeof shortDays]}`;
  }

  // Otherwise list them
  const formattedDays = sortedOpenDays.map(day => shortDays[day as keyof typeof shortDays]).join(', ');
  return `Available ${formattedDays}`;
};
