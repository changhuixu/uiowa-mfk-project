import { Injectable } from '@angular/core';
import {
  emptyMfk,
  Mfk,
  stringify,
  validateStructure,
} from '../../../../projects/uiowa/uiowa-mfk/src/public-api';
import { Observable, of, throwError } from 'rxjs';

export interface FavoriteMfkDto {
  id: number;
  univId: string;
  alias: string;
  mfkString: string;
  mfk: Mfk;
  valid: boolean;
  validationMessage: string;
}
export function emptyFavoriteMfkDto(): FavoriteMfkDto {
  const x = {
    id: 0,
    univId: '',
    alias: '',
    mfkString: '',
    mfk: emptyMfk(),
    valid: false,
    validationMessage: '',
  };
  x.mfk.iact = '6218';
  return x;
}
export interface MfkValidationResult {
  valid: boolean;
  statusMessage: string;
}

@Injectable({ providedIn: 'root' })
export class MfkService {
  private favoriteMfks: FavoriteMfkDto[] = [];
  private nextId = 1;

  getMyFavoriteMfks(): Observable<FavoriteMfkDto[]> {
    return of(this.favoriteMfks);
  }
  addFavoriteMfk(alias: string, mfk: Mfk): Observable<FavoriteMfkDto> {
    if (alias.length > 50) {
      return throwError(() => new Error('Please use an Alias that is shorter than 50 characters.'));
    }
    if (mfk.iact[0] !== '6') {
      return throwError(() => new Error('IACT should start with 6.'));
    }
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
  removeFavoriteMfk(id: number): Observable<void> {
    this.favoriteMfks = this.favoriteMfks.filter((favorite) => favorite.id !== id);
    return of(void 0);
  }
  updateAliasMfk(id: number, alias: string, mfk: Mfk): Observable<FavoriteMfkDto> {
    if (mfk.iact[0] !== '6') {
      return throwError(() => new Error('IACT should start with 6.'));
    }
    const validationResult = validateStructure(mfk);
    if (validationResult.length) {
      return throwError(() => new Error('Invalid MFK structure.'));
    }
    const index = this.favoriteMfks.findIndex((favorite) => favorite.id === id);
    if (index === -1) {
      return throwError(() => new Error('Favorite MFK not found.'));
    }
    const dto: FavoriteMfkDto = {
      id,
      univId: this.favoriteMfks[index].univId,
      alias,
      mfkString: stringify(mfk),
      mfk: { ...mfk },
      valid: true,
      validationMessage: '',
    };
    this.favoriteMfks = this.favoriteMfks.map((favorite) => (favorite.id === id ? dto : favorite));
    return of(dto);
  }
  validateMfk(mfk: Mfk): Observable<MfkValidationResult> {
    const mfkStructureErrors = validateStructure(mfk);
    if (mfkStructureErrors.length) {
      return of({ valid: false, statusMessage: mfkStructureErrors.join(' ') });
    }
    return of({ valid: true, statusMessage: '' });
  }
}
