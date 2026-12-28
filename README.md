# UIowa Mfk

[![Build Status](https://github.com/changhuixu/uiowa-mfk-project/actions/workflows/main.yml/badge.svg)](https://github.com/changhuixu/uiowa-mfk-project/actions)
[![npm](https://img.shields.io/npm/v/@uiowa/uiowa-mfk.svg?style=flat-square)](https://www.npmjs.com/package/@uiowa/uiowa-mfk)

`uiowa-mfk` is an Angular library for MFK input. The demo app shows common MFK input configurations, validations, and Favorite MFK management. The library requires Angular `^22.0.0` and [@uiowa/digit-only](https://github.com/changhuixu/ngx-digit-only) `^22.0.0`. Its major version follows Angular's major version.

## [Demo](https://changhuixu.github.io/uiowa-mfk-project/)

The Favorite MFK Input demo keeps favorites in memory and checks MFK format only.

## Features

- `uiowa-mfk-input`

  1. Number only input fields with fixed lengths.
  1. Smartly handle paste strings for input fields.
  1. Auto fill 0s in the MFK input field when hit <kbd>Tab</kbd> key.
  1. Auto jump to the previous field in the MFK input component when hit <kbd>Backspace</kbd> key.
  1. Auto focus next fields when current MFK input field is full.
  1. Allow set field(s) default value(s).
  1. Allow set readonly field(s).
  1. Configure a validation pattern for each field.
  1. Provide MFK common methods.
  1. Provide MFK validation method and service.
  1. Emit MFK changes for input edits, including paste and deletion.
  1. Normalize simultaneous MFK and option updates before emitting the resulting value.

- `uiowa-mfk-string`

  1. Show MFK string in a `<span>` tag.
  1. Auto detect BRF field in the string.

- `mfkString` pipe and `whoKeyString` pipe

## Field widths

Field widths are defined in the component stylesheet; `MfkFieldOption` no longer exposes `width`.

## Using the input in a form

`uiowa-mfk-input` can be placed inside a parent form. Its internal Angular controls are standalone
and do not contribute to the parent Angular form's value or validity; use `[(mfk)]` or
`(mfkChange)` to access the MFK. Native form submissions and browser validation still include
the individual named MFK inputs, so multiple MFK inputs produce repeated field names.

## Other possible features

- `uiowa-favorite-mfk`

  1. Select Favorite MFK and show it in MFK input.
  1. Clear MFK input.
  1. Real-time indication for determine if an MFK is "favorite" or not.
  1. Add/Remove Favorite MFK.
  1. Provide Favorite MFK common methods.
  1. Provide Favorite MFK crud service.
  1. Provide Favorite MFKs change event API.

- `split-cost`

  1. Allow to add one or more MFKs and set their percentages.
  1. Allow to edit/delete MFKs and their percentages.
  1. Check if the total percentage is 100%.
