// Function that calcualte the number of days between two dates

export const calculateDays = (date1, date2) => {
  // Convert to Date objects if strings are passed
  const d1 = date1 instanceof Date ? date1 : new Date(date1);
  const d2 = date2 instanceof Date ? date2 : new Date(date2);

  // Validate dates
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
    throw new Error('Invalid date provided');
  }

  // Use UTC to avoid DST issues
  const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());

  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const diffInMs = Math.abs(utc2 - utc1);

  return Math.floor(diffInMs / millisecondsPerDay);
};

// Example usage:
// console.log(calculateDays('2024-01-01', '2024-01-10')); // Output: 9
// console.log(calculateDays(new Date('2024-03-01'), new Date('2024-03-15'))); // Output: 14
