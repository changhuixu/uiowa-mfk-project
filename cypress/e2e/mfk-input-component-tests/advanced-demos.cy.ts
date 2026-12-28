import { MfkFieldOption } from '../../../projects/uiowa/uiowa-mfk/src/lib/models/mfk-field-option';
import { MfkFieldName } from '../../../projects/uiowa/uiowa-mfk/src/lib/models/mfk-field-name';
import { emptyMfk, toMfk } from '../../../projects/uiowa/uiowa-mfk/src/lib/models/mfk-tools';

describe('Advanced Demos', () => {
  function updateMfkAndOptions(mfk: ReturnType<typeof toMfk> | 'current') {
    cy.get('app-advanced-demos').then(($host) => {
      cy.window().then((win) => {
        const ng = (win as typeof win & {
          ng: {
            getComponent(element: Element): {
              mfk1: ReturnType<typeof toMfk>;
              options1: MfkFieldOption[];
            };
            applyChanges(component: object): void;
          };
        }).ng;
        const demo = ng.getComponent($host[0]);
        demo.mfk1 = mfk === 'current' ? { ...demo.mfk1 } : mfk;
        demo.options1 = [new MfkFieldOption(MfkFieldName.IACT, '6218', true)];
        ng.applyChanges(demo);
      });
    });
  }

  beforeEach(() => {
    cy.visit('#/advanced-demos');
  });

  it('should preserve the readonly field in an MFK input', () => {
    cy.get('#mfk1-string > uiowa-mfk-string').invoke('text').should('be.equal', '-----xxxx----');

    cy.get('button#update-value1-btn').click();

    cy.get('#update-mfk-value > uiowa-mfk-input > .mfk-container > :nth-child(6) > input')
      .should('have.value', 'xxxx')
      .should('have.attr', 'readonly');

    cy.get('#mfk1-string > uiowa-mfk-string')
      .invoke('text')
      .should('be.equal', '020-12-1012-01001-00000000-xxxx-000-00111-12-3555');
  });

  it('should not emit when refreshed options do not change the normalized MFK', () => {
    cy.get('#mfk1-change-count')
      .should('have.text', 'Output Count: 1');
    cy.get('#refresh-options1-btn').click();
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 1');
  });

  it('emits one normalized value when the parent updates the MFK and options together', () => {
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 1');
    updateMfkAndOptions(toMfk('0201210120100100000000621900000111123555'));
    cy.get('#mfk1-string > uiowa-mfk-string')
      .should('have.text', '020-12-1012-01001-00000000-6218-000-00111-12-3555');
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 2');
  });

  it('emits an option change when the parent also provides an equivalent MFK', () => {
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 1');
    updateMfkAndOptions('current');
    cy.get('#mfk1-string > uiowa-mfk-string').should('have.text', '-----6218----');
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 2');
    updateMfkAndOptions('current');
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 2');
    updateMfkAndOptions({ ...emptyMfk(), iact: '1234' });
    cy.get('#mfk1-string > uiowa-mfk-string').should('have.text', '-----6218----');
    cy.get('#mfk1-change-count').should('have.text', 'Output Count: 3');
  });

  it('emits only the full MFK when an edit and paste occur in the same turn', () => {
    const data = new DataTransfer();
    data.setData('text/plain', '240-16-2933-00000-53330450-6218-000-00000-30-0000');
    cy.get<HTMLInputElement>('#mfk-change-snapshots input[name="fund"]').then(($input) => {
      const input = $input[0];
      input.value = '2';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new ClipboardEvent('paste', {
        clipboardData: data,
        bubbles: true,
        cancelable: true,
      }));
    });
    cy.get('#mfk3-changes').should(($el) => {
      const events = JSON.parse($el.text());
      expect(events).to.have.length(2);
      expect(events[1]).to.deep.equal(toMfk('2401629330000053330450621800000000300000'));
    });
  });

  it('should emit MFK snapshots instead of a mutable reference', () => {
    const field = '#mfk-change-snapshots input[name="fund"]';
    const changes = '#mfk3-changes';

    cy.get(field).type('1');
    cy.get(changes).then(($el) => {
      const events = JSON.parse($el.text());
      expect(events[0].fund).to.equal('');
      expect(events[1].fund).to.equal('1');
    });

    cy.get(field).type('2');
    cy.get(changes).then(($el) => {
      const events = JSON.parse($el.text());
      expect(events[1].fund).to.equal('1');
      expect(events[2].fund).to.equal('12');
    });
  });

  it('should allow to set options', () => {
    cy.get('#checkbox-readonly').click();
    cy.get('#checkbox-brf').click();
    cy.get('#set-option2-btn').click();

    cy.get('#configurable-options pre').then(($el) => {
      const json = JSON.parse($el[0].textContent || '');
      expect(json.length).to.be.equal(2);
      expect(json[0].name).to.be.equal('iact');
      expect(json[0].defaultValue).to.be.equal('6218');
      expect(json[0].readonly).to.be.equal(true);
      expect(json[1].name).to.be.equal('brf');
      expect(json[1].defaultValue).to.be.equal('');
    });
    cy.get('#mfk2-string > uiowa-mfk-string').invoke('text').should('be.equal', '-----6218----');

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(6) > input')
      .should('have.value', '6218')
      .should('have.attr', 'readonly');

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container  input').then(($el) => {
      expect($el.length).to.be.equal(11);
    });
    cy.get('#configurable-options input[name="org"]').invoke('css', 'width').then((width) => {
      cy.get('#configurable-options input[name="brf"]').should('have.css', 'width', width);
    });
  });

  it('should zero-fill an empty optional BRF field on Tab', () => {
    cy.get('#checkbox-brf').click();
    cy.get('#set-option2-btn').click();

    cy.get('#configurable-options > uiowa-mfk-input .mfk-field:nth-child(11) input')
      .should('have.attr', 'name', 'brf')
      .should('have.attr', 'maxlength', '2')
      .trigger('keydown', { key: 'Tab', code: 'Tab', keyCode: 9, which: 9 })
      .should('have.value', '00');
    cy.get('#mfk2-string > uiowa-mfk-string')
      .invoke('text')
      .should('match', /-00$/);
  });

  it('should not update existing MFK after set options with default value but not readonly', () => {
    const dt = new DataTransfer();
    dt.setData('text/plain', '0201210120100100000000621900000111123555');
    const pasteEvent = new ClipboardEvent('paste', {
      clipboardData: dt,
      bubbles: true,
      cancelable: true,
    });

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(2) > input').then(
      (inputs) => {
        expect(inputs.length).to.be.equal(1);
        inputs[0].dispatchEvent(pasteEvent);
      }
    );
    cy.get(
      '#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(6) > input'
    ).should('have.value', '6219');

    cy.get('#set-option2-btn').click();

    cy.get('#configurable-options pre').then(($el) => {
      const json = JSON.parse($el[0].textContent || '');
      expect(json.length).to.be.equal(1);
      expect(json[0].name).to.be.equal('iact');
      expect(json[0].defaultValue).to.be.equal('6218');
      expect(json[0].readonly).to.be.equal(false);
    });
    cy.get('#mfk2-string > uiowa-mfk-string')
      .invoke('text')
      .should('be.equal', '020-12-1012-01001-00000000-6219-000-00111-12-3555');

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(6) > input')
      .should('have.value', '6219')
      .should('not.have.attr', 'readonly');
  });

  it('should update existing MFK after set options with default value and readonly', () => {
    const dt = new DataTransfer();
    dt.setData('text/plain', '0201210120100100000000621900000111123555');
    const pasteEvent = new ClipboardEvent('paste', {
      clipboardData: dt,
      bubbles: true,
      cancelable: true,
    });

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(2) > input').then(
      (inputs) => {
        expect(inputs.length).to.be.equal(1);
        inputs[0].dispatchEvent(pasteEvent);
      }
    );
    cy.get(
      '#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(6) > input'
    ).should('have.value', '6219');

    cy.get('#checkbox-readonly').click();
    cy.get('#set-option2-btn').click();
    cy.get('#configurable-options pre').then(($el) => {
      const json = JSON.parse($el[0].textContent || '');
      expect(json.length).to.be.equal(1);
      expect(json[0].name).to.be.equal('iact');
      expect(json[0].defaultValue).to.be.equal('6218');
      expect(json[0].readonly).to.be.equal(true);
    });
    cy.get('#mfk2-string > uiowa-mfk-string')
      .invoke('text')
      .should('be.equal', '020-12-1012-01001-00000000-6218-000-00111-12-3555');

    cy.get('#configurable-options > uiowa-mfk-input > .mfk-container > :nth-child(6) > input')
      .should('have.value', '6218')
      .should('have.attr', 'readonly');
  });
});
