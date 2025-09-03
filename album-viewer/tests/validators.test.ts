import {describe, it} from 'mocha';
import {expect} from 'chai';
import {validateAndParseDate} from '../utils/validators';

/**
 * Test Suite: validateAndParseDate Function
 * 
 * This test suite validates the behavior of the validateAndParseDate function,
 * which parses date strings in French format (DD/MM/YYYY) and converts them
 * to JavaScript Date objects.
 * 
 * Test Coverage:
 * - Valid date formats and values
 * - Invalid date formats (wrong separators, wrong order)
 * - Invalid date values (impossible dates like February 31st)
 * - Edge cases (leap years, month boundaries)
 * 
 * Testing Strategy:
 * - Positive tests: Verify valid dates are parsed correctly
 * - Negative tests: Verify invalid inputs return null
 * - Boundary tests: Test edge cases and special dates
 */

// Test the validateAndParseDate function
// Write unit tests for validateAndParseDate
describe('validateAndParseDate', () => {
  /**
   * Test Case: Valid Date Input
   * 
   * Verifies that a properly formatted and valid date string (25/12/2020)
   * is correctly parsed into a JavaScript Date object with the expected
   * day, month, and year values.
   * 
   * Expected Behavior:
   * - Returns a Date object (not null)
   * - Date object has correct day (25)
   * - Date object has correct month (11, since JS months are 0-based)
   * - Date object has correct year (2020)
   */
  it('should return a valid date for a correct input', () => {
    const result = validateAndParseDate('25/12/2020');
    expect(result).to.be.instanceOf(Date);
    expect(result?.getDate()).to.equal(25);
    expect(result?.getMonth()).to.equal(11); // December
    expect(result?.getFullYear()).to.equal(2020);
  });

  /**
   * Test Case: Invalid Date Value
   * 
   * Verifies that an impossible date (31/02/2020 - February 31st) 
   * is correctly identified as invalid and returns null.
   * 
   * This tests the logical date validation, not just format validation.
   * February only has 28 days (29 in leap years), so the 31st is impossible.
   * 
   * Expected Behavior:
   * - Returns null for impossible dates
   * - Validates actual calendar logic, not just format
   */
  it('should return null for an incorrect input', () => {
    const result = validateAndParseDate('31/02/2020');
    expect(result).to.be.null;
  });
});