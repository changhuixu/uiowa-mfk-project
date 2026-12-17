import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  emptyMfk,
  Mfk,
  MfkFieldName,
  MfkFieldOption,
  MfkInput,
  MfkString,
  toMfk,
} from '../../../projects/uiowa/uiowa-mfk/src/public-api';

@Component({
  selector: 'app-advanced-demos',
  imports: [MfkInput, MfkString, JsonPipe, FormsModule],
  templateUrl: './advanced-demos.html',
  styleUrl: './advanced-demos.css',
})
export class AdvancedDemos {
  mfkFields = [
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
  ];
  withBrf: boolean = false;
  field: keyof Mfk = MfkFieldName.IACT;
  defaultValue = '6218';
  isReadonly = false;
  mfk1: Mfk = emptyMfk();
  options1 = [new MfkFieldOption(MfkFieldName.IACT, 'xxxx', true)];
  mfk1ChangeCount = 0;
  mfk2: Mfk = emptyMfk();
  options2: MfkFieldOption[] = [];
  mfk3: Mfk = emptyMfk();
  mfk3Changes: Mfk[] = [];

  onMfk1Change(mfk: Mfk) {
    this.mfk1 = mfk;
    this.mfk1ChangeCount++;
  }

  refreshOptions1() {
    this.options1 = [...this.options1];
  }

  captureMfk3Change(mfk: Mfk) {
    this.mfk3Changes.push(mfk);
  }

  updateMfk1() {
    this.mfk1 = toMfk('0201210120100100000000621900000111123555');
  }

  setOptions2() {
    if (!this.field) {
      return;
    }
    try {
      this.options2 = [];
      const opt = new MfkFieldOption(this.field, this.defaultValue, this.isReadonly);
      if (opt.defaultValue) {
        this.mfk2[this.field] = this.defaultValue;
      }
      this.options2 = [...this.options2, opt];
      if (this.withBrf) {
        this.options2 = [...this.options2, new MfkFieldOption(MfkFieldName.BRF)];
      } else {
        this.options2 = this.options2.filter((x) => x.name !== MfkFieldName.BRF);
      }
    } catch (e) {
      alert(e);
    }
  }
  resetOptions2() {
    this.options2 = [];
  }
}
