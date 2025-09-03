/**
 * Validates and parses a date string in French format (DD/MM/YYYY).
 * 
 * This function takes a date string in the format DD/MM/YYYY and validates
 * that it represents a valid calendar date. It performs both format validation
 * (using regex) and logical date validation (checking if the date actually exists).
 * 
 * @param dateString - The date string to validate and parse in DD/MM/YYYY format
 * @returns A Date object if the input is valid, null otherwise
 * 
 * @example
 * ```typescript
 * // Valid dates
 * validateAndParseDate('25/12/2020'); // Returns Date object for December 25, 2020
 * validateAndParseDate('29/02/2020'); // Returns Date object for Feb 29, 2020 (leap year)
 * 
 * // Invalid dates
 * validateAndParseDate('31/02/2020'); // Returns null (February 31st doesn't exist)
 * validateAndParseDate('25-12-2020'); // Returns null (wrong format)
 * validateAndParseDate('invalid');    // Returns null (not a date)
 * ```
 * 
 * @throws Does not throw errors - returns null for any invalid input
 */
export function validateAndParseDate(dateString: string): Date | null {
  const datePattern = /^(\d{2})\/(\d{2})\/(\d{4})$/; // DD/MM/YYYY
  const match = dateString.match(datePattern);
  if (!match) return null;

  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10) - 1; // Months are zero-based in JS Date
  const year = parseInt(match[3], 10);

  const date = new Date(year, month, day);
  // Check if the date is valid
  if (
    date.getFullYear() === year &&
    date.getMonth() === month &&
    date.getDate() === day
  ) {
    return date;
  }
  return null;
}


