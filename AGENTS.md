# AGENTS.md

Phishing-Check is a Thunderbird add-on (128+, Manifest V2) that scores incoming mail
with simple rules, tags suspicious mail as "Phishing-Verdacht" and shows the reasons in a
banner above the message. Everything runs locally: no network requests, no runtime dependencies.

## Files

| Path | Purpose |
|---|---|
| `manifest.json` | Add-on manifest: version, permissions, entry points |
| `rules.js` | All detection rules and word/brand/domain lists. Pure functions, no Thunderbird APIs |
| `background.js` | Thunderbird side: checks new mail, sets tag/junk, folder context menu, answers the banner script |
| `display/` | Script and styles of the banner above the mail |
| `options/` | Settings page: threshold, mark as junk, trusted domains |
| `icons/` | Add-on icon |
| `build.js` | Packs the add-on into an `.xpi` |
| `eslint.config.js` | ESLint setup with the `sonarjs` and `regexp` plugins |
| `tests/rules.test.js` | Rule tests with anonymized mails |
| `tests/real-mails.test.js` | Runs the rules over local `.eml` files, skipped if there are none |
| `tests/eml.js` | Minimal `.eml` parser for the tests |
| `.github/workflows/tests.yml` | CI: test and build on push and pull request |
| `dist/` | Build output, not in git |
| `Test-Emails/` | Real mails for local tests, not in git |

## How it works

`normalizeMail()` in `background.js` turns a message into a plain object. `analyze()` in
`rules.js` runs every function in `RULES` on it and adds up the scores of the findings
(`{ id, score, text }`). Score >= threshold (default 5) is `phishing`, >= half of it is
`warning`, otherwise `ok`. Only `phishing` is tagged; the banner shows for both.

## Build and test

Needs Node 20+; the build also needs the `zip` command. Only linting needs `npm install`.

```bash
npm test         # all tests
npm run build    # dist/phishing-check-<version>.xpi
npm install      # once, for the linter
npm run lint     # ESLint
```

To try it in Thunderbird: Add-ons -> gear icon -> Debug Add-ons -> Load Temporary Add-on ->
`manifest.json`.

Real mails: `Test-Emails/*.eml` must be detected as phishing, `Test-Emails/ok/*.eml` must not.

## Conventions

- User-visible text, README and commit messages are in German; code comments and test names in English.
- New rule: write the function, add it to `RULES`, add tests for a hit and for legitimate mail
  that must stay unflagged, and update the rule table in `README.md`.
- Keep `rules.js` free of Thunderbird APIs so it stays testable with Node.
- Never commit real mails or real addresses; rebuild the pattern anonymized in `tests/rules.test.js`.
- For a release, bump the version in both `manifest.json` and `package.json`.
- Mail content is untrusted: insert it with `textContent`, never as HTML.
