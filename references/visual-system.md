# Visual system

Values here create the feel: air, quiet surfaces, clear hierarchy. They work with any palette and any typeface. Colours and fonts come from the project through the keys in `assets/theme.css`. Corners and ornament come from `DESIGN.md`.

**Contents**

1. Colour by role
2. Type
3. Space and layout
4. Depth
5. Icons
6. Charts and the energy scale
7. Responsive behaviour
8. Tailwind conventions

## 1. Colour by role

Use keys by job. If you are typing a hex value or a font name in a component, something is missing from the mapping.

| Job                                                 | Token                                                    |
| --------------------------------------------------- | -------------------------------------------------------- |
| Page                                                | `bg-ground`                                              |
| Card, form, panel                                   | `bg-surface` with `border-line`                          |
| Quiet fill: icon tile, inset panel, inactive option | `bg-tint`                                                |
| Heading, price, key fact                            | `text-ink`                                               |
| Body                                                | `text-ink-soft`                                          |
| Caption, unit, helper text                          | `text-ink-faint`                                         |
| Main button, dark band, footer                      | `bg-brand` with `text-on-brand` and `text-on-brand-soft` |
| Link, active state, icon                            | `text-brand`                                             |
| Punctuation                                         | `bg-accent` with `text-on-accent`                        |
| Input border                                        | `border-line-strong`                                     |

**Why three ink levels.** The reference sets text as percentages of one colour and ended up with more than a dozen near-identical greys, the most common one at 3.5:1 contrast (the minimum is 4.5:1). Its calm look comes from space and hierarchy, not from pale text. Solid, readable levels keep the calm and drop the problem.

**Accent is not a text colour on light grounds.** Bright accents on white fall below 2:1. Use the accent as a fill with dark text on it, as a shape next to text, or on dark bands where it has contrast.

**On a dark band, change the button.** A brand button on a brand band disappears. Use a light button (`bg-surface text-brand`) or an accent fill (`bg-accent text-on-accent`), and an outline in `on-brand` for the second action. Build this as a variant of the shared button, so that nobody has to remember it.

**Rhythm of strong colour.** Two to four full-strength brand areas per page, footer included. Space them out: near the top as a thin strip or a band, once in the middle, once at booking or closing. Never stack two dark bands directly on each other unless they form one block.

Between them, alternate `ground` and `surface` so sections separate without heavy dividers. Where two neighbours share a ground, use a single hairline or just the space.

## 2. Type

| Role                 | Size (mobile → desktop) | Notes                                       |
| -------------------- | ----------------------- | ------------------------------------------- |
| Hero heading         | 36 → 52–64 px           | Line height 1.05–1.15, 3 lines at most      |
| Page heading (inner) | 32 → 44–48 px           |                                             |
| Section heading      | 26–30 → 32–40 px        | Clear step down from the hero               |
| Card heading         | 17–20 px                |                                             |
| Lead paragraph       | 17 → 18–20 px           | One per section, 60 characters wide or less |
| Body                 | 16 px                   | Line height 1.6, 70 characters wide or less |
| Small body (cards)   | 15 px, 14 at the least  |                                             |
| Caption, unit        | 13 px                   | The floor. Nothing smaller, anywhere        |
| Price                | 36–48 px                | Currency sign smaller and raised or lighter |
| Statistic            | 32 → 44–56 px           |                                             |

- Headings get slightly tighter tracking (−0.01 to −0.025em) depending on the face. Body stays at 0.
- Weight contrast is enough: one heavy weight for headings and numbers, regular for body, medium or semibold for labels.
- Set numbers as type, not decoration: numeral in `ink` at display size, its label directly beneath in `ink-faint`. This pairing is one of the strongest carriers of the feel.
- Use `tabular-nums` wherever digits line up: tables, charts, prices in a list.
- One highlighted phrase in a heading at most, and not in every heading.
- Left-align by default. Centre only short, symmetrical content: a heading of one or two lines above a grid. Don't centre paragraphs over three lines.

## 3. Space and layout

- Container: `wrap`, 1280 px at most, 20 px gutters on phones, 40 px on desktop.
- `wrap` includes the gutters, so a border or background on the same element runs into the margin. Put lines and fills on a child.
- Section padding: `section-y` (64 → 104 px). Use `section-y-tight` for strips, link rows and headers.
- Heading to content: 40–56 px. Within a text group: 16–24 px. Between cards: 16–24 px. Between columns: 48–80 px.
- **Space inside a group is always clearly smaller than the space around it.** Most "something is off" feelings come from breaking this.
- Reading columns: 680–760 px for FAQ, articles and legal text.
- Vary the column ratios: 5/7, 4/8, 7/5, full width. A page where everything is halves or four equal cards looks like a template.
- Let one element per page break the container, such as a full-width image, band or scale.

**Card discipline.** Use cards for things that can be compared or chosen: prices, services, articles. Don't put ordinary text in a card to make it look designed. Never nest a bordered card in a bordered card. Use `bg-tint` insets without borders instead.

## 4. Depth

Hairline first, shadow second:

1. Resting card: 1 px `line` border, `shadow-rest` or none.
2. Interactive card on hover: border goes to `line-strong` or `brand`, shadow to `shadow-lift`. No big jumps.
3. Floating things (dropdown, dialog, the one hero object): `shadow-float`.

Sticky navigation: ground or surface at 85–90% opacity with a light backdrop blur and a hairline below.

## 5. Icons

- One set, one stroke width. Lucide (`react-icons/lu` or `lucide-react`) suits the tone. Use brand icons only for social networks and WhatsApp.
- 16 px inline, 20 px in tiles, 24 px standing alone. Colour: `brand` or `ink-faint`.
- An icon should speed up recognition: house, office, phone, calendar. If it only fills a corner, remove it. A row of cards each with an icon in a tinted square is the most worn-out pattern on the web, so use it once per page at most.
- Decorative icons get `aria-hidden`. Icon-only buttons get an accessible name.

## 6. Charts and the energy scale

Data is this industry's best illustration. Make it true and plain.

**Energy scale**

- Colours come from the `label-*` keys, filled with the official scale. The order never changes.
- Every class shows its letter. Colour alone is not enough for colour-blind visitors.
- Text on the fills: the contrast script prints whether to use white or ink for each class. Light greens, yellow and orange need dark text.
- **Choose one meaning for length and use it on every page.** Longer = uses more energy is the most natural, and matches how printed labels look. The reference shows it one way on one page and the opposite way on another.
- Give it a point: mark the visitor's class, the legal minimum, or the average. A scale without a message is decoration.
- Draw your own version: stepped blocks, a horizontal band with a pointer, a tall ladder beside text, arrows. Avoid a pill followed by a rounded bar in a grey track.
- Classes and rules change over time. Check the current official scale before drawing it.

**Other charts**

- Horizontal bars for named categories, with value and percentage right-aligned in tabular figures. They work on phones and need no axis.
- One colour for all bars. Use the accent for the single bar you are talking about.
- Write the finding as the heading ("Most homes we inspect are class C or better"), and what is measured as the subheading.
- Animate bars from zero once when they enter the view. Skip it for reduced motion.
- Show the period and the source in a caption.

## 7. Responsive behaviour

- Design the phone layout deliberately. Most visitors come from a search result or an ad on a phone.
- Use two main steps, around 640 and 1024 px. Add others only when the content needs them.
- Four equal cards become a long tower on phones. For prices, prefer a compact list of rows on small screens: name left, price right, tap to choose. It shows every option on one screen.
- Keep the booking action reachable on phones: in the header, or as a slim bar at the bottom that hides while the form is in view. If there is a floating chat button, make sure that it never covers the main action or form fields.
- Touch targets are at least 44 px high, with 8 px between them.
- Absolutely positioned ornaments cause sideways scrolling on phones. Clip them with `overflow-x-clip` on the section, or hide them.
- Check 320, 390, 768, 1024 and 1440. Check Dutch copy too, since it has longer words.

## 8. Tailwind conventions

- Tailwind 4 with tokens in `@theme`. Use generated utilities: `bg-brand`, `rounded-card`, `shadow-lift`, `ease-settle`, `font-display`.
- Never build class names from pieces (`bg-${x}`). Tailwind can't see them and the style silently disappears. Map to full class names.
- When a shared component sets `inline-flex`, adding `hidden` from outside may lose, because the order in the stylesheet decides and not the order in the attribute. Wrap it in a `<div className="hidden lg:block">`, or use `tailwind-merge`.
- Use a link for navigation and a button for actions. Style a link as a button when needed. Never put a `<button>` inside an `<a>`.
- Put every repeated class string into a component the second time you type it.
