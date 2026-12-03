---
name: trust-first-design
description: Design language for calm, proof-first marketing websites for energy label companies and similar certified local service businesses (inspections, home services, advisory). Use it whenever you create, style or restructure any page, section, component, landing page, booking form or design tokens in such a project, even if the request only says "build the homepage", "make this look better" or "add a pricing section". It carries over the feel and UX of a proven reference site while each project keeps its own colours and fonts and gets a visibly different composition. Assumes Next.js and Tailwind CSS 4.
---

# Calm, proof-first service websites

This skill was learned from a reference site whose feel and ease of use clients love. You are building something that **feels** the same to use and **looks** like a different company made it. The companies involved compete with each other, so a lookalike would hurt both of them. Treat "would someone put these two side by side and call it a copy?" as a real failure, as serious as a broken form.

## Why the reference works

People buying an energy label did not want to. The law, a notary or a landlord told them to. They are mildly annoyed, unsure what it costs, and unsure whom to trust. The design answers that mood:

1. **Proof before persuasion.** A rating, a credential and a real number appear before any claim. Trust is the product, so it comes first.
2. **Answers in the order people ask.** Are you legitimate? What does it cost? What happens next? How do I book? What else might go wrong? Every page is a path through those questions.
3. **Prices in the open.** Shown as large numerals, with the VAT status beside them and no "request a quote" for standard work. This does more for trust than any testimonial.
4. **One action, everywhere.** Every button leads to the same booking form, and the form already knows which service and price was clicked. Nobody repeats themselves.
5. **Quiet surfaces, few strong moments.** A light ground, plain cards, hairline borders, lots of air. One deep brand colour appears in full strength only two to four times per page, so each appearance means something.
6. **Scannable, not readable.** Short headings, items in threes, fours and sixes, two lines of text at most. Visitors skim the whole page in under a minute and still get the message.
7. **The subject is the decoration.** The energy scale, real inspections and real numbers do the visual work. Ornament stays in the background.
8. **Motion settles once.** Things arrive softly, then stay still. It feels cared for, not busy.

These eight are what you keep. If a decision is not covered anywhere in this skill, pick the option that serves them best.

## Keep, take from the project, change, fix

|                           | What                                                                                                                                                                                                                       | What you do                                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Keep**                  | The eight principles above, the booking flow, the spacing and restraint                                                                                                                                                    | Follow them closely                                                                                                               |
| **Take from the project** | Colours and fonts                                                                                                                                                                                                          | This skill has standard keys for them and no values. Fill the keys from the project's own palette and fonts. Never bring your own |
| **Change**                | What people recognise in the composition: hero, how sections open, the signature motif, shapes, section order                                                                                                              | Replace it. `references/identity.md` lists each fingerprint with alternatives                                                     |
| **Fix**                   | Known weak spots in the reference: pale body text, accent-coloured text on white, auto-advancing hero, content hidden until JavaScript runs, every section opening the same way, hand-copied components that drifted apart | Do better. The rules are built into the reference files                                                                           |

## Workflow

Work in this order. Each step names the file to read for it, so you only load what you need.

### 1. Check for existing decisions

Look for `DESIGN.md` in the project root. If it exists, the identity is already chosen: follow it, skip to step 4, and don't reinvent anything. Consistency between sessions matters more than a slightly better idea.

### 2. Fill in the brief

Copy `assets/brand-brief.md` and fill it in from what the user gives you: logo, colours, services, prices, credentials, numbers, reviews, languages. Ask for what is missing, in one go, and only for what blocks you.

Never invent facts. Numbers, reviews, partner logos, certificates, guarantees and turnaround times are legal and commercial claims. Where something is missing, leave a visible placeholder such as `[[number of labels issued]]` and list the gaps when you hand over.

### 3. Map the palette and fonts, then choose the composition

Read `references/identity.md`.

First find the project's palette and fonts and fill the keys in `assets/theme.css` with them. If the project already has its own variables, point the keys at those. If there is no palette or font yet, ask the user and wait for the answer. Working with invented colours "for now" tends to become permanent.

Then decide hero, openings, shape language and signature, and write everything to `DESIGN.md`. Run:

```bash
node <this-skill>/scripts/check-contrast.mjs src/app/globals.css
```

Fix every failure before building, by assigning the project's colours differently and not by adding new ones. If a pair can't work with this palette, show the user which one.

If the user is available, show them the plan in a few lines (colour roles, hero idea, signature) before building pages.

### 4. Plan the page

Read `references/pages-and-flows.md` for the page you are building. Write a short outline first: the visitor's question, the section that answers it, its layout, its ground colour. Check that outline against the rhythm rules before writing any JSX. Monotony is much easier to spot in an outline than in code.

### 5. Build shared pieces first

Button, section opening, card, reveal, accordion, form field, price. Build each once and import it everywhere. In the reference, pages that re-typed these by hand ended up with different corners, different label styles and one nearly invisible button.

Read `references/visual-system.md` for type, spacing, colour use and depth, and `references/motion-and-states.md` for animation, hover, focus, forms and async states.

### 6. Compose sections

Read the entries you need in `references/sections.md`. Each gives the section's job, the content it needs, several layouts and what tends to go wrong. Pick layouts that fit the content and differ from their neighbours.

Read `references/content.md` before writing or placing any copy.

### 7. Look at it

Run the page and take screenshots at 1440, 768 and 390 pixels wide. Judging from code alone misses the problems that matter most. Then go through the checklist below and fix what you find.

## Reference files

| File                              | Read it when                                                                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| `references/identity.md`          | Starting a project: mapping colours and fonts to the keys, choosing hero idea, shape and motif |
| `references/visual-system.md`     | Styling anything                                                                               |
| `references/sections.md`          | Building or changing a section                                                                 |
| `references/pages-and-flows.md`   | Planning a page, navigation or the booking flow                                                |
| `references/content.md`           | Writing, shortening or placing copy; numbers; translations                                     |
| `references/motion-and-states.md` | Animation, hover, focus, forms, loading, errors                                                |
| `assets/brand-brief.md`           | Intake, and the template for `DESIGN.md`                                                       |
| `assets/theme.css`                | Setting up tokens: the standard keys, empty                                                    |
| `scripts/check-contrast.mjs`      | After any colour change                                                                        |

## Checklist before handing over

**Feel**

- [ ] Within the first screen: what this is, one real proof point, one clear action
- [ ] Price, or the route to it, is one click or a short scroll away from anywhere
- [ ] Every booking button reaches the same form, with service and price carried over
- [ ] Full-strength brand colour appears two to four times on the page, not more
- [ ] Any section can be understood by reading only its heading and the largest thing in it

**Identity**

- [ ] Every colour and font on the page comes from the project, through the standard keys. No hex values or font names in components
- [ ] None of the fingerprints in `references/identity.md` are present
- [ ] Squint at a screenshot: hero shape, section openings and rhythm read as another company, even in greyscale
- [ ] No text, image, icon set-up or number was taken from a competitor's site

**Quality**

- [ ] `check-contrast.mjs` passes, and the brand button is never placed on a brand-coloured band
- [ ] No sideways scrolling at 390 or 320 pixels, before and after scrolling the page
- [ ] No two neighbouring sections share the same layout
- [ ] With JavaScript off, all content is still visible
- [ ] With reduced motion on, nothing moves by itself
- [ ] Everything works by keyboard, with a visible focus ring
- [ ] One `h1` per page, headings in order, correct `lang` on the page
- [ ] All copy comes from the translation files, in every language
- [ ] No `[[placeholder]]` left unless it is listed in your hand-over
