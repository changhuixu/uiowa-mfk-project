import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { emptyMfk, Mfk, validateStructure } from '../../../../projects/uiowa/uiowa-mfk/src/public-api';
import { Observable, of, shareReplay, switchMap, tap, throwError } from 'rxjs';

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
  private httpClient = inject(HttpClient);

  private readonly api = 'api/mfks';
  private favoriteMfks$?: Observable<FavoriteMfkDto[]>;

  getMyFavoriteMfks(): Observable<FavoriteMfkDto[]> {
    if (!this.favoriteMfks$) {
      this.favoriteMfks$ = this.httpClient
        .get<FavoriteMfkDto[]>(`${this.api}/my-favorites`)
        .pipe(shareReplay(1));
    }
    return this.favoriteMfks$;
  }
  addFavoriteMfk(alias: string, mfk: Mfk): Observable<FavoriteMfkDto> {
    if (alias.length > 50) {
      return throwError(() => new Error('Please use an Alias that is shorter than 50 characters.'));
    }
    if (mfk.iact[0] !== '6') {
      return throwError(() => new Error('IACT should start with 6.'));
    }
    return this.validateMfk(mfk).pipe(
      switchMap((validationResult) => {
        if (!validationResult.valid) {
          return throwError(() => new Error(validationResult.statusMessage));
        }
        this.favoriteMfks$ = undefined;
        return this.httpClient
          .post<FavoriteMfkDto>(`${this.api}/my-favorites`, { alias, mfk })
          .pipe(tap(() => (this.favoriteMfks$ = undefined)));
      }),
    );
  }
  removeFavoriteMfk(id: number) {
    this.favoriteMfks$ = undefined;
    return this.httpClient
      .delete(`${this.api}/${id}`)
      .pipe(tap(() => (this.favoriteMfks$ = undefined)));
  }
  updateAliasMfk(id: number, alias: string, mfk: Mfk): Observable<FavoriteMfkDto> {
    if (mfk.iact[0] !== '6') {
      return throwError(() => new Error('IACT should start with 6.'));
    }
    return this.validateMfk(mfk).pipe(
      switchMap((validationResult) => {
        if (!validationResult.valid) {
          return throwError(() => new Error(validationResult.statusMessage));
        }
        this.favoriteMfks$ = undefined;
        return this.httpClient
          .post<FavoriteMfkDto>(`${this.api}/${id}`, { alias, mfk })
          .pipe(tap(() => (this.favoriteMfks$ = undefined)));
      }),
    );
  }
  validateMfk(mfk: Mfk): Observable<MfkValidationResult> {
    const mfkStructureErrors = validateStructure(mfk);
    if (mfkStructureErrors.length) {
      return of({ valid: false, statusMessage: 'Invalid MFK structure.' });
    }
    return this.httpClient.post<MfkValidationResult>(`${this.api}/validation-result`, mfk);
  }
}
