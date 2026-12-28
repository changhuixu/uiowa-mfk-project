import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  emptyMfk,
  Mfk,
  MfkFieldName,
  MfkFieldOption,
  MfkInput,
  MfkString,
  MfkStringPipe,
  toMfk,
  WhoKeyStringPipe,
} from '../../../projects/uiowa/uiowa-mfk/src/public-api';

@Component({
  imports: [
    MfkInput,
    MfkString,
    MfkStringPipe,
    WhoKeyStringPipe,
    FormsModule,
    ReactiveFormsModule,
    JsonPipe,
  ],
  selector: 'app-basic-demos',
  templateUrl: './basic-demos.html',
  styleUrl: './basic-demos.css',
})
export class BasicDemos {
  mfk1: Mfk = emptyMfk();
  mfk2: Mfk = emptyMfk();
  options2 = [new MfkFieldOption(MfkFieldName.IACT, 'xxxx', true)];
  mfk3: Mfk = { iact: '6128' } as Mfk;
  options3 = [new MfkFieldOption(MfkFieldName.IACT, '6128')];
  mfk4: Mfk = emptyMfk();
  options4 = [new MfkFieldOption(MfkFieldName.IACT, '', false, '^6[0-9]{0,3}$')];
  mfk5 = toMfk('2604350644010000000000602652020100000000');
  mfk6 = toMfk('5104350644010000000000602652020100000000');
  mfk7: Mfk = emptyMfk();
  mfk8: Mfk = emptyMfk();
  reactiveParentForm = new FormGroup({ reference: new FormControl('') });
  outputCount = 0;

  log(mfk: Mfk) {
    this.outputCount++;
    console.log(mfk);
  }
}
