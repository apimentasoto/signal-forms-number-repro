# signal forms — number input write-back repro

Minimal reproduction for angular/angular: a `number | null` field bound to a native
`<input>` via `[formField]` loses characters while typing, because the parsed model value
is written back onto the input on every keystroke.

The whole repro is one standalone component: `src/app/app.ts`. No Angular Material, no router.

## Run

```bash
npm install
npm start        # http://localhost:4200
```

## Reproduce

Type **character-by-character** (do not paste, do not set `input.value`):

| # | Field | Typed keystroke-by-keystroke | Expected | Actual |
|---|-------|------------------------------|----------|--------|
| A | `type=number` | `-` `0` `.` `5` | `-0.5` | `0.5` (minus dropped) |
| B | `type=number` | `1` `.` `0` `0` `0` `0` `5`, then Backspace, then `4` | `1.00004` | `14` |
| C | `type=text`   | `-` `0` `.` `5` | `-0.5` | `0.5` (minus dropped) |

Injecting the whole value in one programmatic `InputEvent` (e.g. `-0.5`) keeps it intact —
only incremental typing is affected. The equivalent reactive-forms setup (`FormControl`)
does not show this.

## Environment

Angular resolved to **22.0.5** (`package.json` pins `^22.0.0`). Also reproduced on `22.1.0-next.4`.
