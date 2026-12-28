import { Component, Injectable, signal } from '@angular/core';
import { of } from 'rxjs';
import {
  Mfk,
  MfkString,
  stringify,
  validateStructure,
} from '../../../projects/uiowa/uiowa-mfk/src/public-api';
import { FavoriteMfkInput } from './favorite-mfk-input/favorite-mfk-input';
import { FavoriteMfkDto, MfkService } from './favorite-mfk-input/mfk.service';

@Injectable()
class DemoMfkService {
  private favoriteMfks: FavoriteMfkDto[] = [];
  private nextId = 1;

  getMyFavoriteMfks() {
    return of(this.favoriteMfks);
  }

  validateMfk(mfk: Mfk) {
    const errors = validateStructure(mfk);
    return of({ valid: errors.length === 0, statusMessage: errors.join(' ') });
  }

  addFavoriteMfk(alias: string, mfk: Mfk) {
    const dto: FavoriteMfkDto = {
      id: this.nextId++,
      univId: '',
      alias,
      mfkString: stringify(mfk),
      mfk: { ...mfk },
      valid: true,
      validationMessage: '',
    };
    this.favoriteMfks = [...this.favoriteMfks, dto];
    return of(dto);
  }
}

@Component({
  imports: [FavoriteMfkInput, MfkString],
  selector: 'app-add-mfk',
  styleUrl: './add-mfk.css',
  templateUrl: './add-mfk.html',
  providers: [{ provide: MfkService, useClass: DemoMfkService }],
})
export class AddMfk {
  readonly mfk = signal<Mfk | undefined>(undefined);
}
