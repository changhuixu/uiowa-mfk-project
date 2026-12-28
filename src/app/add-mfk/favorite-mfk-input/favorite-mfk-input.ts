import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { LoadingBar } from '@uiowa/spinner';
import {
  areEqual,
  emptyMfk,
  Mfk,
  MfkFieldName,
  MfkFieldOption,
  MfkInput,
  validateStructure,
  WhoKeyStringPipe,
} from '../../../../projects/uiowa/uiowa-mfk/src/public-api';
import { finalize } from 'rxjs/operators';
import { FavoriteMfkDto, MfkService } from './mfk.service';

@Component({
  imports: [FontAwesomeModule, FormsModule, MfkInput, LoadingBar, WhoKeyStringPipe],
  selector: 'app-favorite-mfk-input',
  templateUrl: './favorite-mfk-input.html',
  styleUrls: ['./favorite-mfk-input.css'],
})
export class FavoriteMfkInput {
  private readonly svc = inject(MfkService);
  private modalService = inject(NgbModal);

  btnText = input<string>('Add an MFK');
  mfkAdded = output<Mfk>();
  faLightbulb = faLightbulb;
  favoriteMfks: FavoriteMfkDto[] = [];
  selectedMfk: FavoriteMfkDto | null = null;
  mfk: Mfk = emptyMfk();
  options = [new MfkFieldOption(MfkFieldName.IACT, '6218', true)];
  busy = signal(false);
  private modalRef?: NgbModalRef;
  errorMessages: string[] = [];
  showAdd = false;
  alias = '';

  onMfkSelected(mfk: Mfk) {
    this.alias = '';
    this.mfkChanged(mfk);
  }
  mfkChanged(mfk: Mfk) {
    this.mfk = mfk;
    this.errorMessages = [];
    const a = this.favoriteMfks.find((x) => areEqual(x.mfk, this.mfk));
    this.showAdd = !a && validateStructure(this.mfk).length === 0;
    if (a?.id !== this.selectedMfk?.id) {
      this.selectedMfk = a ?? null;
    }
  }

  open(content: any) {
    this.svc.getMyFavoriteMfks().subscribe((x) => {
      this.favoriteMfks = x;
      this.mfk = emptyMfk();
      this.selectedMfk = null;
      this.showAdd = false;
      this.alias = '';
      this.errorMessages = [];
      this.modalRef = this.modalService.open(content, {
        ariaLabelledBy: 'modal-title',
        size: 'lg',
        backdrop: 'static',
      });
    });
  }

  private add() {
    this.busy.set(true);
    this.svc
      .validateMfk(this.mfk)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe((x) => {
        if (!x.valid) {
          this.errorMessages.push(x.statusMessage);
        } else {
          this.mfkAdded.emit(this.mfk);
          this.modalRef?.close();
        }
      });
  }

  save() {
    this.errorMessages = validateStructure(this.mfk);
    if (this.errorMessages.length) {
      return;
    }

    if (this.alias) {
      this.busy.set(true);
      this.svc
        .addFavoriteMfk(this.alias, this.mfk)
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: (dto) => {
            this.favoriteMfks = [...this.favoriteMfks, dto];
            this.mfkChanged(dto.mfk);
            alert(`New Favorite MFK added.`);
            this.mfkAdded.emit(this.mfk);
            this.modalRef?.close();
          },
          error: (e) => {
            this.errorMessages.push(e.error || e.message || 'Failed adding a new Favorite MFK.');
          },
        });
    } else {
      this.add();
    }
  }
}
