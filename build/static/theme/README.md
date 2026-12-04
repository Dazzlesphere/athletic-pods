# Theme tokens

The starting contract between the mockups and the theme builder.

| File | What it is |
| --- | --- |
| `tokens/<theme>.json` | Each theme as data: `tokens` (colours, fonts, shadows) and `styles` (switches such as card style or heading case). Values are taken from `assets/site.css`. |
| `tailwind.css` | Tailwind v4 bridge: utilities such as `bg-paper`, `text-strong` and `font-display` read the CSS variables, and style switches become variants such as `glass:` and `tapered:`. |

## How a theme is applied

1. The builder writes `tokens` as CSS variables on `:root`. Use the variable names in `site.css`, for example `paper` becomes `--paper` and `text` becomes `--l-ink`.
2. It writes `styles` as `data-*` attributes on `<html>`, for example `data-cards="glass" data-shadows="tapered"`.
3. Components use Tailwind utilities and variants that read those variables and attributes, so changing a theme never means editing component markup.

## Where the mockups stand

The colour and font tokens are fully applied. Every theme in the mockups switches through these variables.

The `styles` switches describe what each theme does, but `site.css` still implements them with selectors per theme (`.ath[data-theme="electric"] …`). Porting a component means moving its themed rules behind the switches: for example, `glass:` instead of `[data-theme="electric"]`. Any theme can then use glass cards, tapered shadows or pinstripes.

Radius, spacing and display-scale tokens are the next ones to pull out of `site.css`.
