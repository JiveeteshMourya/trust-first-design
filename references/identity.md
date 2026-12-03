# Identity: same feel, different company

The feel comes from structure, restraint and honesty. Recognition comes from a handful of surface choices.

**Colours and fonts belong to the project.** This skill brings standard keys for them (`assets/theme.css`) and rules for how to spread them over a page. It brings no values. Never introduce a palette or typeface of your own. If the project has none yet, ask for it.

What you do decide is composition: hero, section openings, shape, signature, layouts and order.

**Contents**

1. What people recognise first
2. Fingerprints to avoid
3. Mapping the project's palette
4. When the palette resembles the reference
5. Mapping the project's fonts
6. Shape language
7. The signature
8. Imagery
9. Writing it down

## 1. What people recognise first

In roughly this order: colour mass, hero silhouette, headline typeface, how each section opens, and one repeated ornament.

Colour and typeface come from the project, so they usually differ by themselves. The rest is up to you:

- **Hero, section openings and signature must all be different from the reference.**
- Of the second group (shape language, pricing layout, process layout, booking layout, inner page header, statistics treatment, section order) **change at least four**.

The same layouts in other colours are a re-skin, and people notice re-skins.

## 2. Fingerprints to avoid

This is what the reference site looks like. Each item is fine design. Together they are its face, so don't reproduce them. (It is deep green with lime accents on a cool white, in neutral sans-serif type. That is only here so you can recognise it. Your colours and fonts come from the project.)

| Fingerprint of the reference                                                                                                                    | Directions to take instead                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Small uppercase, widely spaced label above each heading, with a short accent line beside it                                                     | Open with the heading itself; a plain sentence-case topic in brand colour; a question; a large numeral; the heading in a left rail with content on the right |
| Hero: text left, photo right in front of a large thin ring with small orbiting dots, vertical slide dots on the far left, three rotating slides | One strong, still hero. See the hero layouts in `sections.md`                                                                                                |
| Dark stat tile overlapping the hero photo's bottom-left corner                                                                                  | Proof as a line of text under the button, a strip below the hero, or a caption on the photo                                                                  |
| Grids of small dots peeking out behind photos and cards                                                                                         | Your own signature, section 7, or nothing                                                                                                                    |
| Two overlapping portrait photos with a round "years of experience" badge between them                                                           | One wide working photo with a caption; a small sequence of three; a team row with names                                                                      |
| Row of customer avatars ending in "+N"                                                                                                          | Named quote, or the review platform's score with a link                                                                                                      |
| White card listing six points with small round accent bullets                                                                                   | Plain two-column list with check icons and no card; a sentence; a comparison table                                                                           |
| Curved arch dividing two sections                                                                                                               | Straight edges, or a change of ground colour                                                                                                                 |
| Pill-shaped tab switch above four equal price cards, the second one ringed with a small pill on its top edge                                    | Price list, calculator-style selector, or table. See `sections.md`                                                                                           |
| Dark rounded panel with four circled icons, each with a tiny numbered bubble                                                                    | Numbered timeline, horizontal track, or a day-by-day list                                                                                                    |
| Booking form card pulled up over a dark full-width band, map on the right, three-part contact bar below                                         | Form beside a "what happens next" column; stepped form; form in a side panel                                                                                 |
| Inner pages opening with a dark, video-backed band and centred white text                                                                       | Light header with the answer straight away; header with a relevant photo; header with a tool in it                                                           |
| Fully round buttons with large-radius white cards everywhere                                                                                    | Another shape language, section 6                                                                                                                            |
| Soft blurred glows in the page corners                                                                                                          | Flat ground, or a single tinted band                                                                                                                         |
| Home order: hero, about, partners, certificates, pricing, explainer, booking, FAQ                                                               | Another spine from `pages-and-flows.md`                                                                                                                      |

One or two weak echoes are unavoidable, since price cards are price cards. Three or more on one screen means you are drifting back.

## 3. Mapping the project's palette

Look for the palette before asking: `globals.css`, an existing `@theme` or Tailwind config, CSS variables, a brand guide, the logo file, a Figma file, the brief. Then assign each colour to a key by the **job** it can do, not by its name in the project.

| Key                                | Give it the project colour that…                                                     |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| `brand`                            | is the main brand colour and can carry white or very light text as a full-width band |
| `brand-hover`                      | is the next step of that colour, slightly lighter or darker                          |
| `on-brand`, `on-brand-soft`        | are readable on `brand`: strongest, and one step softer                              |
| `accent`                           | is the secondary or highlight colour, clearly different from `brand`                 |
| `on-accent`                        | is readable on `accent`, usually the same as `ink`                                   |
| `ground`, `surface`                | are the lightest neutrals: page, and cards on top of it                              |
| `tint`                             | is a quiet fill, one step darker than `ground`                                       |
| `ink`, `ink-soft`, `ink-faint`     | are the text colours, from darkest to the lightest that is still readable            |
| `line`, `line-strong`              | are the borders: barely visible, and clearly visible                                 |
| `danger`, `danger-tint`, `success` | are the project's status colours                                                     |
| `label-*`                          | are the official energy scale. They carry meaning and are not brand colours          |

**If the project already has variables,** keep them as the source and point the keys at them. Nothing existing breaks, and there is one place to change a colour:

```css
--color-brand: var(--primary);
--color-ground: var(--background);
```

**If the palette has fewer colours than there are keys,** derive the missing ones from colours it does have, and don't add a new hue:

```css
--color-ink-soft: color-mix(in oklab, var(--color-ink) 80%, var(--color-ground));
--color-tint: color-mix(in oklab, var(--color-brand) 8%, var(--color-ground));
--color-brand-hover: color-mix(in oklab, var(--color-brand) 88%, var(--color-on-brand));
```

The percentages are a starting point. Adjust them until the check passes.

**If a brand colour is too bright to carry white text,** don't quietly darken it. Use it as `accent` and take a darker colour from the palette as `brand`, or give it dark text through `on-brand`. If neither works, show the user the failing pair and ask.

**If there is only one brand colour,** `accent` may be a light mix of it. A site with one colour used well is better than one with an invented second colour.

Then run the check. It lists empty keys and unreadable pairs:

```bash
node scripts/check-contrast.mjs path/to/globals.css [file-with-existing-variables.css]
```

**Proportions matter more than the hues.** They are what makes the page feel calm, whatever the palette: about 85% ground and surface, 10% brand, and under 2% accent. Where the energy scale appears, let the rest of the palette step back, because the scale is loud by nature.

## 4. When the palette resembles the reference

Green is common in this industry, so this will happen. The project's palette still wins. Keep it, and do three things:

1. Tell the user in one sentence, so that it is their decision.
2. Distribute it differently. If the reference uses the dark colour for full-width bands, let yours live in type, lines and illustrations on light grounds, or let another colour from the palette carry the bands.
3. Put extra distance into everything you do control: hero, openings, shape and signature. Change six of the second group instead of four.

## 5. Mapping the project's fonts

Two keys: `font-display` for headings, prices, statistics and buttons, and `font-text` for everything else. Point them at the project's fonts. One family for both is fine, with weight and size making the difference.

```tsx
// app/layout.tsx: load the project's fonts, expose them as variables on <html>
const display = localFont({ src: "…", variable: "--font-brand-display" });
```

```css
@theme inline {
  --font-display: var(--font-brand-display), system-ui;
  --font-text: var(--font-brand-text), system-ui;
}
```

Then look at them in use, because the type sizes in `visual-system.md` are starting points and every typeface is different:

- Set a price and a class at display size ("€ 1.234,50", "A+++"). Numbers are the stars of these pages. If the display font's numerals are weak, use the text font for numbers.
- Check é, ë, ï and €.
- Adjust letter spacing and line height to the face. Wide faces need smaller headings, and condensed ones can go larger.
- Check that the text font has tabular figures (`tabular-nums`) for tables. If not, right-align and accept small differences.
- Load only the weights you use.

## 6. Shape language

Pick one and apply it to buttons, inputs, cards, images, tags and charts:

- **Square-shouldered:** 2 to 6 pixel corners, visible lines, table-like structure. Technical and confident.
- **Soft rectangle:** 8 to 12 pixel corners on everything, buttons included. Friendly and neutral.
- **Mixed on purpose:** square images and bands with rounded controls, or the reverse.
- **Open:** few or no cards. Structure comes from space, lines and ground changes.

Concentric corners look right: inner radius = outer radius minus the padding between them.

## 7. The signature

One idea that belongs to this client and makes the site memorable. It should come from the work, not from a decoration library. Places to look:

- The inspection: measuring marks, tape-measure ticks, floor plan lines, a thermal camera's colour blocks, a clipboard's checkboxes
- The building: façade rhythm, a section through a house showing roof, walls, glass and floor, brick bond, window grids
- The label: the stepped profile of the scale, a class letter set very large
- The place: a province outline, a canal section, a street elevation of local house types
- The logo: one shape from it, cropped or enlarged

Rules:

- Choose **one**. Use it in up to three places per page, and give it a job at least once. A house cross-section that labels the inspection points is better than the same drawing used as wallpaper.
- Draw it as inline SVG using the colour keys, so that it stays sharp and follows the palette.
- It sits behind or beside content, never over text.
- If it can be removed and nobody would miss it, it is not a signature. Find a better one or leave it out.

Decide where the one bold moment of the page is, usually the hero, and keep everything around it plain.

## 8. Imagery

The reference relies on bright, natural photos of advisors at work. Keep the honesty, change the look:

- Best: real photos of the client's own people, tools and the houses they inspect. Ask for them early.
- Decide a consistent treatment: crop, framing, light, distance. Close-ups of hands and instruments, or straight-on façades, look very different from mid-shots of smiling advisors.
- If photos must be generated or licensed, keep them plausible for the region: Dutch windows, brick, sockets and streets. No fake logos on clothing, no thumbs-up, no wind turbines on desks.
- Never present a generated person as a named employee or customer.
- No good photos? Use the illustration signature, the energy scale or type instead. A strong typographic hero beats a weak stock photo.

## 9. Writing it down

Record the outcome in `DESIGN.md` at the project root, using the second half of `assets/brand-brief.md`. The next agent or developer will follow it, so state decisions and reasons, not options.

Then do the comparison honestly. For hero, section openings, signature and each changed item from the second group, write one line: "reference does X, we do Y". If any line reads "similar, but…", go back and change it.
