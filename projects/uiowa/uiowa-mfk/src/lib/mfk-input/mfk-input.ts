import {
  Component,
  computed,
  effect,
  ElementRef,
  input,
  Input,
  OnChanges,
  output,
  SimpleChanges,
  viewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DigitOnlyDirective } from '@uiowa/digit-only';
import { Mfk } from '../models/mfk';
import { MfkFieldName } from '../models/mfk-field-name';
import { MfkFieldOption } from '../models/mfk-field-option';
import { areEqual, emptyMfk, toMfk } from '../models/mfk-tools';

@Component({
  imports: [DigitOnlyDirective, FormsModule],
  selector: 'uiowa-mfk-input',
  templateUrl: './mfk-input.html',
  styleUrl: './mfk-input.css',
})
export class MfkInput implements OnChanges {
  private _mfk: Mfk = emptyMfk();
  private _optionsEffectMfk?: Mfk;
  private _lastEmittedMfk?: Mfk;
  @Input()
  set mfk(mfk: Mfk) {
    // Keep normalization here for both parent values and option changes. Do not emit here:
    // ngOnChanges handles later input updates, and the options effect emits the initial value.
    // Copy into a complete MFK so normalization never mutates the parent's object.
    const m = Object.assign(emptyMfk(), mfk);
    const options = this._options();
    // Defaults fill empty fields; readonly fields always use their configured default.
    options
      .filter((o) => o.defaultValue)
      .forEach((o) => (m[o.name] = m[o.name] || o.defaultValue));
    options.filter((o) => o.readonly).forEach((o) => (m[o.name] = o.defaultValue));
    // A configured optional BRF field is represented as an empty string, not undefined.
    if (options.some((o) => o.name === MfkFieldName.BRF) && m.brf === undefined) {
      m.brf = '';
    }
    this._mfk = m;
  }
  get mfk(): Mfk {
    return this._mfk;
  }
  mfkChange = output<Mfk>();

  options = input<MfkFieldOption[]>([]);
  protected _options = computed(() => this.mergeOptions(this.options()));
  mfkInputFields = viewChildren(DigitOnlyDirective);
  elementId = 'mfk-container_';
  elementName = 'mfk-container_';

  constructor(el: ElementRef) {
    const rand = Math.random().toString(36).substring(2);
    this.elementId +=
      el.nativeElement.getAttribute('id') || el.nativeElement.getAttribute('name') || rand;
    this.elementName +=
      el.nativeElement.getAttribute('name') || el.nativeElement.getAttribute('id') || rand;

    let firstRun = true;
    effect(() => {
      const previousMfk = this.mfk;
      this.mfk = previousMfk;
      const shouldEmit = firstRun || !areEqual(previousMfk, this.mfk);
      firstRun = false;
      if (shouldEmit) {
        this._optionsEffectMfk = { ...this.mfk };
        this.emitMfkChange();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    // The setter has already normalized the input. The options effect emits the initial value,
    // so only emit here for later, distinct parent updates.
    const change = changes['mfk'];
    if (!change) {
      return;
    }

    // The setter may have run before the new options were assigned.
    if (changes['options'] && change.currentValue) {
      this.mfk = change.currentValue;
    }

    const optionsEffectMfk = this._optionsEffectMfk;
    this._optionsEffectMfk = undefined;
    if (
      change.firstChange ||
      !change.currentValue ||
      (this._lastEmittedMfk &&
        areEqual(change.currentValue, this._lastEmittedMfk) &&
        areEqual(this.mfk, this._lastEmittedMfk)) ||
      (optionsEffectMfk &&
        areEqual(change.currentValue, optionsEffectMfk) &&
        areEqual(this.mfk, optionsEffectMfk))
    ) {
      return;
    }

    if (
      areEqual(change.previousValue, change.currentValue) &&
      (!changes['options'] || (this._lastEmittedMfk && areEqual(this._lastEmittedMfk, this.mfk)))
    ) {
      return;
    }

    this.emitMfkChange();
  }

  paste(e: ClipboardEvent) {
    const pastedInput: string = e.clipboardData?.getData('text/plain').replace(/\D/g, '') ?? ''; // get a digit-only string
    if (!pastedInput) {
      return;
    }
    if (pastedInput.length >= 40) {
      const mfk_temp = toMfk(pastedInput);
      if (!areEqual(this.mfk, mfk_temp)) {
        this.mfk = mfk_temp;
        this.emitMfkChange();
      }
    }
  }

  updateField(fieldName: keyof Mfk, value: string) {
    if (this.mfk[fieldName] !== value) {
      this.mfk[fieldName] = value;
      // A full-MFK paste also triggers an input event before the paste handler runs.
      queueMicrotask(() => {
        if (!this._lastEmittedMfk || !areEqual(this._lastEmittedMfk, this.mfk)) {
          this.emitMfkChange();
        }
      });
    }
  }

  onKeydown(e: KeyboardEvent) {
    const target = e.target as HTMLInputElement;
    const fieldName = target.name as keyof Mfk;

    // handle "tab" key --> auto fill '0's if the input field has not completed
    if (e.key === 'Tab') {
      if (target.readOnly) {
        return;
      }
      const originalValue = this.mfk[fieldName] ?? '';
      let value = originalValue;
      while (value.length < target.maxLength) {
        value = value.concat('0');
      }
      this.mfk[fieldName] = value;
      // emit now: the matching keyup may fire outside the component after Tab moves focus
      if (value !== originalValue) {
        this.emitMfkChange();
      }
      return;
    }

    // handle "backspace" key
    if ((e.key === 'Backspace' || e.code === 'Backspace') && this.mfk[fieldName]?.length === 0) {
      const options = this._options();
      const currentInputFieldIndex = options.findIndex((o) => o.name === fieldName);
      // auto jump to the previous input field when current field is empty
      for (let i = currentInputFieldIndex - 1; i >= 0; i--) {
        if (options[i].readonly) {
          continue;
        }
        const prevInputField = this.mfkInputFields().find(
          (v) => v.inputElement['name'] === options[i].name,
        );
        prevInputField?.inputElement.focus();
        break;
      }
    }
  }
  onKeyup(e: KeyboardEvent) {
    if (!/^[0-9]$/.test(e.key)) {
      return; // only numbers can trigger auto jump feature.
    }

    const target = e.target as HTMLInputElement;
    const fieldName = target.name as keyof Mfk;
    if (this.mfk[fieldName]?.length === target.maxLength) {
      // auto jump to the next input field when current field is full
      const options = this._options();
      const currentInputFieldIndex = options.findIndex((o) => o.name === fieldName);
      for (let i = currentInputFieldIndex + 1; i < options.length; i++) {
        if (options[i].readonly) {
          continue;
        }
        const nextInputField = this.mfkInputFields().find(
          (v) => v.inputElement['name'] === options[i].name,
        );
        nextInputField?.inputElement.focus();
        break;
      }
    }
  }

  private mergeOptions(options: MfkFieldOption[] = []): MfkFieldOption[] {
    const result: MfkFieldOption[] = [
      new MfkFieldOption(MfkFieldName.FUND),
      new MfkFieldOption(MfkFieldName.ORG),
      new MfkFieldOption(MfkFieldName.DEPT),
      new MfkFieldOption(MfkFieldName.SUBDEPT),
      new MfkFieldOption(MfkFieldName.GRANTPGM),
      new MfkFieldOption(MfkFieldName.IACT),
      new MfkFieldOption(MfkFieldName.OACT),
      new MfkFieldOption(MfkFieldName.DACT),
      new MfkFieldOption(MfkFieldName.FN),
      new MfkFieldOption(MfkFieldName.CCTR),
    ];
    if (options && options.length > 0) {
      for (const option of options) {
        const fieldOption = result.find((o) => o.name === option.name);
        if (fieldOption) {
          const index = result.indexOf(fieldOption);
          result[index] = option;
        } else {
          result.push(option);
        }
      }
    }
    return result;
  }

  private emitMfkChange(): void {
    const mfk = { ...this.mfk };
    this._lastEmittedMfk = { ...mfk };
    this.mfkChange.emit(mfk);
  }
}
