import type { Mfk } from './mfk';

export class MfkFieldName {
  static readonly FUND = 'fund' as const satisfies keyof Mfk;
  static readonly ORG = 'org' as const satisfies keyof Mfk;
  static readonly DEPT = 'dept' as const satisfies keyof Mfk;
  static readonly SUBDEPT = 'subdept' as const satisfies keyof Mfk;
  static readonly GRANTPGM = 'grantpgm' as const satisfies keyof Mfk;
  static readonly IACT = 'iact' as const satisfies keyof Mfk;
  static readonly OACT = 'oact' as const satisfies keyof Mfk;
  static readonly DACT = 'dact' as const satisfies keyof Mfk;
  static readonly FN = 'fn' as const satisfies keyof Mfk;
  static readonly CCTR = 'cctr' as const satisfies keyof Mfk;
  static readonly BRF = 'brf' as const satisfies keyof Mfk;
}

export const MFK_NUMERIC_PATTERN = '^[0-9]+$';

export const MFK_STRING_FIELDS = [
  MfkFieldName.FUND,
  MfkFieldName.ORG,
  MfkFieldName.DEPT,
  MfkFieldName.SUBDEPT,
  MfkFieldName.GRANTPGM,
  MfkFieldName.IACT,
  MfkFieldName.OACT,
  MfkFieldName.DACT,
  MfkFieldName.FN,
  MfkFieldName.CCTR,
] as const satisfies readonly (keyof Mfk)[];

export const MFK_FIELDS = [...MFK_STRING_FIELDS, MfkFieldName.BRF] as const satisfies readonly (
  keyof Mfk
)[];

export const MFK_FIELD_METADATA = {
  [MfkFieldName.FUND]: { label: 'Fund', length: 3 },
  [MfkFieldName.ORG]: { label: 'Org', length: 2 },
  [MfkFieldName.DEPT]: { label: 'Dept', length: 4 },
  [MfkFieldName.SUBDEPT]: { label: 'Subdept', length: 5 },
  [MfkFieldName.GRANTPGM]: { label: 'Grant/Pgm', length: 8 },
  [MfkFieldName.IACT]: { label: 'Iact', length: 4 },
  [MfkFieldName.OACT]: { label: 'Oact', length: 3 },
  [MfkFieldName.DACT]: { label: 'Dact', length: 5 },
  [MfkFieldName.FN]: { label: 'Fn', length: 2 },
  [MfkFieldName.CCTR]: { label: 'Cctr', length: 4 },
  [MfkFieldName.BRF]: { label: 'Brf', length: 2 },
} as const satisfies Record<keyof Mfk, { label: string; length: number }>;
