/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

'use strict';

const js = require('@eslint/js');
const globals = require('globals');
const regexp = require('eslint-plugin-regexp');
const sonarjs = require('eslint-plugin-sonarjs');

module.exports = [
  { ignores: ['dist/', 'Test-Emails/', '.tmp/'] },
  js.configs.recommended,
  sonarjs.configs.recommended,
  regexp.configs['flat/recommended'],
  {
    languageOptions: { ecmaVersion: 2023, sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['background.js', 'display/**/*.js', 'options/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, browser: 'readonly', messenger: 'readonly', PhishingRules: 'readonly' },
    },
  },
];
