import { Mfk } from '../../../projects/uiowa/uiowa-mfk/src/lib/models/mfk';
import {
  areEqual,
  emptyMfk,
  stringify,
  toMfk,
  validFormat,
  validateStructure,
} from '../../../projects/uiowa/uiowa-mfk/src/lib/models/mfk-tools';

describe('Unit Test MfkTools functions', () => {
  before(() => {
    expect(areEqual, 'areEqual').to.be.a('function');
    expect(stringify, 'stringify').to.be.a('function');
    expect(emptyMfk, 'emptyMfk').to.be.a('function');
  });

  context('Mfk areEqual function tests', () => {
    it('should return true for two empty Mfk objects', () => {
      const m1: Mfk = {} as Mfk;
      const m2: Mfk = {} as Mfk;
      expect(areEqual(m1, m2)).to.be.true;
    });

    it('should ignore extra properties and treat undefined BRF like omitted BRF', () => {
      const m1 = emptyMfk();
      const m2 = { ...emptyMfk(), brf: undefined, extra: 'ignored' } as Mfk;
      expect(areEqual(m1, m2)).to.be.true;
    });

    it('should return true for same Mfk object', () => {
      const m1: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
      } as Mfk;
      expect(areEqual(m1, m1)).to.be.true;
    });

    it('should return true for two equal Mfk objects -- 1', () => {
      const m1: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
      } as Mfk;
      const m2: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
      } as Mfk;
      expect(areEqual(m1, m2)).to.be.true;
    });

    it('should return true for two equal Mfk objects -- 2', () => {
      const m1: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      const m2: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      expect(areEqual(m1, m2)).to.be.true;
    });

    it('should return false for two not-equal Mfk objects -- 1', () => {
      const m1: Mfk = {} as Mfk;
      const m2: Mfk = {
        fund: '020',
        org: '12',
      } as Mfk;
      expect(areEqual(m1, m2)).to.be.false;
    });

    it('should return false for two not-equal Mfk objects -- 2', () => {
      const m1: Mfk = { iact: '6219' } as Mfk;
      const m2: Mfk = {
        fund: '020',
        org: '12',
      } as Mfk;
      expect(areEqual(m1, m2)).to.be.false;
    });

    it('should return false for two not-equal Mfk objects -- 3', () => {
      const m1: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      const m2: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6218',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      expect(areEqual(m1, m2)).to.be.false;
    });
  });

  context('Mfk stringify function tests', () => {
    it('should return empty string for an empty Mfk object', () => {
      const m: Mfk = {} as Mfk;
      expect(stringify(m)).to.equal('');
    });

    it('should return correct string for a partial Mfk object -- 1', () => {
      const m: Mfk = {
        fund: '020',
        org: '12',
      } as Mfk;
      expect(stringify(m)).to.equal('020-12');
    });

    it('should return correct string for a partial Mfk object -- 2', () => {
      const m: Mfk = {
        iact: '6218',
      } as Mfk;
      expect(stringify(m)).to.equal('6218');
    });

    it('should return correct string for an Mfk object', () => {
      const m: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      expect(stringify(m)).to.equal(
        '020-12-1012-01001-00000000-6219-000-00111-12-3555'
      );
    });

    it('should stringify fields in canonical order regardless of object property order', () => {
      const m = {
        cctr: '3555',
        fn: '12',
        dact: '00111',
        oact: '000',
        iact: '6219',
        grantpgm: '00000000',
        subdept: '01001',
        dept: '1012',
        org: '12',
        fund: '020',
      } as Mfk;
      expect(stringify(m)).to.equal(
        '020-12-1012-01001-00000000-6219-000-00111-12-3555'
      );
    });
  });

  context('emptyMfk function tests', () => {
    it('should create an empty Mfk object', () => {
      const m1: Mfk = {
        fund: '',
        org: '',
        dept: '',
        subdept: '',
        grantpgm: '',
        iact: '',
        oact: '',
        dact: '',
        fn: '',
        cctr: '',
      } as Mfk;
      const m2 = emptyMfk();
      expect(m1).to.not.equal(m2);
      expect(m1).to.deep.equal(m2);
    });

    it('should create an identical empty Mfk object', () => {
      const m1 = emptyMfk();
      const m2 = emptyMfk();
      expect(m1).to.not.equal(m2);
      expect(m1).to.deep.equal(m2);
    });
  });

  context('validateFormat function tests', () => {
    it('should return false for an empty Mfk object', () => {
      const m: Mfk = {} as Mfk;
      expect(validFormat(m)).to.be.false;
    });

    it('should return false for a partial Mfk object', () => {
      const m: Mfk = {
        iact: '6218',
      } as Mfk;
      expect(validFormat(m)).to.be.false;
    });

    it('should return correct string for an Mfk object', () => {
      const m: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
      } as Mfk;
      expect(validFormat(m)).to.be.true;
    });

    it('should return correct string for an Mfk object with Brf', () => {
      const m: Mfk = {
        fund: '020',
        org: '12',
        dept: '1012',
        subdept: '01001',
        grantpgm: '00000000',
        iact: '6219',
        oact: '000',
        dact: '00111',
        fn: '12',
        cctr: '3555',
        brf: '00',
      } as Mfk;
      expect(validFormat(m)).to.be.true;
    });

    it('should reject fields with incorrect individual lengths even when total length matches', () => {
      const mfk = toMfk('0201210120100100000000621900000111123555');
      const malformed = { ...mfk, fund: '0', org: '1234' };
      expect(stringify(malformed)).to.have.length(stringify(mfk).length);
      expect(validFormat(malformed)).to.be.false;
    });

    it('should reject non-numeric field values', () => {
      const mfk = { ...toMfk('0201210120100100000000621900000111123555'), dept: '10a2' };
      expect(validateStructure(mfk)).to.include('Invalid Dept: Value must contain digits only');
      expect(validFormat(mfk)).to.be.false;
    });

    it('should reject non-numeric BRF values when provided', () => {
      const mfk = {
        ...toMfk('0201210120100100000000621900000111123555'),
        brf: 'aa',
      };
      expect(validateStructure(mfk)).to.include('Invalid Brf: Value must contain digits only');
      expect(validFormat(mfk)).to.be.false;
    });
  });
});
