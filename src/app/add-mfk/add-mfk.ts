import { Component, signal } from '@angular/core';
import { Mfk, MfkString } from '../../../projects/uiowa/uiowa-mfk/src/public-api';
import { FavoriteMfkInput } from './favorite-mfk-input/favorite-mfk-input';

@Component({
  imports: [FavoriteMfkInput, MfkString],
  selector: 'app-add-mfk',
  styleUrl: './add-mfk.css',
  templateUrl: './add-mfk.html',
})
export class AddMfk {
  readonly mfk = signal<Mfk | undefined>(undefined);
}
