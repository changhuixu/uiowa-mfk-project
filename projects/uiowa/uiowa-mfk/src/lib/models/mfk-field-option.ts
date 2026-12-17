import type { Mfk } from './mfk';
import {
  MFK_FIELD_METADATA,
  MFK_NUMERIC_PATTERN,
} from './mfk-field-name';

/**
 * Options for MFK field.
 *
 * allows to set field default value, set readonly attribute, set validation regex pattern.  Example usage:
 *
 * ```typescript
 * new MfkFieldOption(MfkFieldName.IACT, '6218')
 * new MfkFieldOption(MfkFieldName.IACT, '6218', true)
 * new MfkFieldOption(MfkFieldName.BRF)
 * ```
 */
export class MfkFieldOption {
  readonly label: string;
  readonly width: number;
  readonly length: number;
  private readonly numericRegex = MFK_NUMERIC_PATTERN;
  /**
   * Options for MFK field.
   *
   * allows to set field default value, set readonly attribute, set validation regex pattern.  Example usage:
   *
   * ```typescript
   * new MfkFieldOption(MfkFieldName.IACT, '6218')
   * new MfkFieldOption(MfkFieldName.IACT, '6218', true)
   * new MfkFieldOption(MfkFieldName.BRF)
   * ```
   *
   * @param name         (Required) the input field name. Use MfkFieldName type to get a proper value.
   * @param defaultValue (Optional) set a default value for this field. Default: ''.
   * @param readonly     (Optional) set to true if the input field is readonly. Default: false.
   * @param valuePattern (Optional) set a regex for this field. Default: '^[0-9]+$'.
   */
  constructor(
    public readonly name: keyof Mfk,
    public readonly defaultValue: string = '',
    public readonly readonly: boolean = false,
    public readonly valuePattern: string = '^[0-9]+$'
  ) {
    this.valuePattern = this.valuePattern || this.numericRegex;

    if (!Object.prototype.hasOwnProperty.call(MFK_FIELD_METADATA, name)) {
      throw new Error(`MFK field name [${name.toUpperCase()}] is invalid.`);
    }
    const metadata = MFK_FIELD_METADATA[name];
    this.label = metadata.label;
    this.length = metadata.length;

    this.width = this.length * 0.65 + 0.75;
    if (this.readonly) {
      if (!this.defaultValue) {
        throw new Error(
          `Default value for readonly field [${name.toUpperCase()}] is required.`
        );
      }
      return; // if readonly, then don't validate default value
    }
    if (defaultValue) {
      if (defaultValue.length !== this.length) {
        throw new Error(
          `The default value [${defaultValue}] for ${name.toUpperCase()} is not ${
            this.length
          } digits long.`
        );
      }

      let reg = new RegExp(this.numericRegex);
      if (!reg.test(defaultValue)) {
        throw new Error(
          `The default value [${defaultValue}] for ${name.toUpperCase()} is not a number.`
        );
      }

      if (this.valuePattern !== this.numericRegex) {
        reg = new RegExp(this.valuePattern);
        if (!reg.test(defaultValue)) {
          throw new Error(
            `The default value [${defaultValue}] for ${name.toUpperCase()} doesn't match RegEx "${this.valuePattern}".`
          );
        }
      }
    }
  }
}
