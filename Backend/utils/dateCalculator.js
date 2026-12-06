const isLeapYear = (year) => {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
};

const getNextOccurrence = (occasionDate, today = new Date()) => {
  const originalDate = new Date(occasionDate);

  if (isNaN(originalDate.getTime())) {
    throw new Error("Invalid occasion date");
  }

  const month = originalDate.getUTCMonth();
  const day = originalDate.getUTCDate();

  const createOccurrence = (year) => {
    let occurrenceDay = day;

    // Handle February 29 in non-leap years
    if (month === 1 && day === 29 && !isLeapYear(year)) {
      occurrenceDay = 28;
    }

    return new Date(Date.UTC(year, month, occurrenceDay));
  };

  const todayStart = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );

  let nextDate = createOccurrence(today.getUTCFullYear());

  if (nextDate < todayStart) {
    nextDate = createOccurrence(today.getUTCFullYear() + 1);
  }

  return nextDate;
};

const getReminderDate = (
  occasionDate,
  reminderDaysBefore,
  today = new Date(),
) => {
  const nextOccurrence = getNextOccurrence(occasionDate, today);

  const reminderDate = new Date(nextOccurrence);
  reminderDate.setUTCDate(reminderDate.getUTCDate() - reminderDaysBefore);

  return reminderDate;
};

module.exports = {
  getNextOccurrence,
  getReminderDate,
  isLeapYear,
};
