import type { Mfk } from './mfk';
import {
  MFK_FIELDS,
  MFK_FIELD_METADATA,
  MFK_STRING_FIELDS,
  MfkFieldName,
} from './mfk-field-name';

/**
 * Checks equality of the defined MFK fields; omitted and undefined optional fields are equivalent.
 * @param mfk1 an Mfk object
 * @param mfk2 an Mfk object
 */
export function areEqual(mfk1: Mfk, mfk2: Mfk): boolean {
  if (!mfk1 || !mfk2) {
    return false;
  }
  for (const field of MFK_FIELDS) {
    if (mfk1[field] !== mfk2[field]) {
      return false;
    }
  }
  return true;
}

/**
 * Converts present standard MFK fields to a hyphen-separated string in canonical field order.
 * @param mfk An Mfk object
 */
export function stringify(mfk: Mfk | null): string {
  if (!mfk) {
    return '';
  }
  return MFK_STRING_FIELDS
    .filter((field) => Object.prototype.hasOwnProperty.call(mfk, field))
    .map((field) => mfk[field])
    .join('-');
}

/**
 * creates an empty Mfk object with all 10 fields being empty string
 */
export function emptyMfk(): Mfk {
  return {
    fund: '',
    org: '',
    dept: '',
    subdept: '',
    grantpgm: '',
    iact: '',
    oact: '',
    dact: '',
    fn: '',
    cctr: '',
  };
}

/**
 * Checks that an MFK has the expected field lengths and contains only digits.
 */
export function validFormat(mfk: Mfk): boolean {
  if (!mfk) {
    return false;
  }
  return validateStructure(mfk).length === 0;
}

/**
 * checks if an Mfk string is in a valid format
 */
export function validMfkString(mfkString: string): boolean {
  const s = mfkString.replace(/\D/g, '');
  return s.length >= 40;
}

/**
 * Checks each required field's length and numeric content, plus the optional BRF field when provided.
 * Returns an empty array when the MFK has a valid structure.
 */
export function validateStructure(mfk: Mfk): string[] {
  const result: string[] = [];

  for (const field of MFK_FIELDS) {
    const value = mfk[field];
    if (field === MfkFieldName.BRF && (value === undefined || value === '')) {
      continue;
    }

    const { label, length } = MFK_FIELD_METADATA[field];
    if (typeof value !== 'string' || value.length !== length) {
      result.push(`Invalid ${label}: Length is incorrect (must be ${length} digits)`);
    }
    if (
      typeof value !== 'string' ||
      value.length === 0 ||
      [...value].some((character) => character < '0' || character > '9')
    ) {
      result.push(`Invalid ${label}: Value must contain digits only`);
    }
  }
  return result;
}

/**
 * Converts a string to an MFK object. Non-digits are stripped; the first 40 digits form the standard
 * fields, and digits 41-42 form BRF when both are present. Any remaining digits are ignored.
 * @param mfkString MFK string
 * @returns MFK object
 */
export function toMfk(mfkString: string): Mfk {
  const mfk: Mfk = {} as Mfk;
  const s = mfkString.replace(/\D/g, '');
  if (s && s.length >= 40) {
    mfk.fund = s.substring(0, 3);
    mfk.org = s.substring(3, 5);
    mfk.dept = s.substring(5, 9);
    mfk.subdept = s.substring(9, 14);
    mfk.grantpgm = s.substring(14, 22);
    mfk.iact = s.substring(22, 26);
    mfk.oact = s.substring(26, 29);
    mfk.dact = s.substring(29, 34);
    mfk.fn = s.substring(34, 36);
    mfk.cctr = s.substring(36, 40);
    if (s.length >= 42) {
      mfk.brf = s.substring(40, 42);
    }
  }
  return mfk;
}
