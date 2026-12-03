# Motion and states

Motion here means "this arrived softly". It never asks for attention, never loops next to text, and never delays someone who wants to act.

**Contents**

1. Motion values
2. Reveal on scroll, done safely
3. Moving content
4. Hover, press, focus
5. Forms
6. Loading, empty, error, result
7. Accordion, tabs, menus

## 1. Motion values

| What                      | Duration    | Movement                                |
| ------------------------- | ----------- | --------------------------------------- |
| Colour, border, underline | 150–200 ms  | none                                    |
| Press                     | 100–150 ms  | scale to 0.98                           |
| Tab or step content       | 250–350 ms  | up 8–14 px, fade                        |
| Accordion                 | 300–350 ms  | height                                  |
| Section reveal            | 500–700 ms  | up 16–24 px, fade                       |
| Hero entrance             | 600–900 ms  | same, in two to four steps of 80–120 ms |
| Chart bars                | 800–1000 ms | from zero, 40–60 ms apart               |

Easing: `ease-settle` for anything that arrives, plain `ease-out` for hover. Bounce at most once per site, for a moment worth celebrating such as a lookup result.

**Keep it to one idea per section.** Reveal the heading and content as one or two groups. If every bullet animates separately, people wait for text.

**Move vertically, not sideways.** Elements parked 30 px to the side before their reveal make the page scroll horizontally on phones. The reference has this bug.

## 2. Reveal on scroll, done safely

Content must be visible without JavaScript, for search engines, for slow connections and when a script fails. So the hidden state only applies once a script has confirmed it can undo it, and only to things below the first screen.

```tsx
"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already in view: leave it alone

    el.dataset.reveal = "waiting";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        io.disconnect();
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
```

```css
.reveal[data-reveal="waiting"] {
  opacity: 0;
  transform: translateY(20px);
}
.reveal[data-reveal="in"] {
  transition:
    opacity 0.6s var(--ease-settle),
    transform 0.6s var(--ease-settle);
}
@media print {
  .reveal {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

Keep page sections as server components and wrap only what moves. There is no need to mark a whole page as a client component for a fade.

The hero's own entrance can be pure CSS with `animation-fill-mode: both`. Don't animate the largest image or heading from fully transparent for long, because it delays the moment the page counts as loaded.

## 3. Moving content

- **No auto-advancing hero.** People read at different speeds, rotating messages get skipped, and accessibility rules require a pause control. Pick the strongest message. If there are three equally good ones, they belong in three sections.
- Logo marquee: only with more logos than fit, slow (40 seconds or longer), paused on hover and focus, still for reduced motion. A static grid is often better.
- Background video: muted, short, under about 2 MB, with a poster image. Skip it on phones and for reduced motion. Text on top needs a strong enough overlay for 4.5:1 at the video's brightest frame.

## 4. Hover, press, focus

- Buttons: slightly lighter or darker fill, and press to 0.98. No lift or glow.
- Cards that are links: border and shadow step up, the heading takes the brand colour, an arrow moves 2–4 px. The whole card is clickable through one link.
- Cards that are not links: **no hover effect.** It promises a click that does not exist.
- Text links in paragraphs are underlined. In navigation, an underline grows in on hover and stays on the current page.
- Images in linked cards may scale to 1.03 over 500 ms, inside a clipped frame.
- Focus: the global `:focus-visible` ring from `theme.css`. Never remove an outline without a replacement that is at least as visible.
- Nothing important appears only on hover. Phones have no hover.

## 5. Forms

The form is where the money is. Make it feel short.

- **Labels above fields, always visible, sentence case.** Placeholders show an example format, not the label.
- Ask only what is needed to call back and give a price. Name, phone, email, address, service is the sensible maximum. Show the rest (company number, notes) only when it applies.
- Say how much work it is and what follows: "Takes one minute. We call you within one working day to set a date." Only if it is true.
- Pre-fill what is known: service and price from the button they clicked, postcode from the lookup tool. Show it as a small summary with a "change" link.
- Use the right input: `type="tel"`, `type="email"`, `inputMode="numeric"`, `autoComplete="name | email | tel | street-address | postal-code"`.
- Input text is 16 px or larger on phones. Below that, iOS zooms the page.
- Inputs are 48 px high, with `border-line-strong`. On focus, the border goes to `brand` with a soft ring.
- Two options: segmented radio control. Three to six: visible choices. More: a select.
- Validate on submit, then per field as they correct it. Clear an error as soon as they edit that field.
- Errors: below the field, in `danger`, with an icon or text as well as colour, saying how to fix it ("Use four digits and two letters, like 1234 AB"). Set `aria-invalid` and `aria-describedby`, and move focus to the first error.
- Accept messy input: spaces, lowercase postcodes, +31 or 06. Normalise it in code.
- Submit button: full width on phones, named after the outcome. While sending: spinner plus "Sending…", disabled, same width.
- If sending fails: keep everything they typed, explain in one sentence, and offer phone or WhatsApp as a way out.
- If it succeeds: go to a thank-you page with its own URL. This also makes conversions measurable.

## 6. Loading, empty, error, result

Every asynchronous part needs all of these, designed and not left over:

| State             | Show                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Idle              | The form with one example ("Try 1234 AB, 10")                                                                                  |
| Loading           | Spinner or skeleton in the space where the result will appear, with a text. No layout jump                                     |
| Found             | The answer first and largest, details grouped below, and the logical next step as a button                                     |
| Nothing found     | Not an error. Say what it probably means and offer the next step: "No registered label for this address. You can request one." |
| Failed            | A neutral sentence, a retry button that keeps the input, and a contact option                                                  |
| Too many requests | When they can try again                                                                                                        |

Announce results with `aria-live="polite"`, and move focus to the result heading.

## 7. Accordion, tabs, menus

- **Accordion:** native `<details>`/`<summary>`, or a button with `aria-expanded` and `aria-controls`. Animate with `grid-template-rows: 0fr → 1fr`. Put the button inside the heading, not the heading inside the button. Closed panels must not be reachable by keyboard.
- **Tabs or option switch:** `role="tablist"` with arrow keys, or radio buttons, which are simpler. Keep the panel height stable so the page does not jump.
- **Mobile menu:** closes on navigation, on Escape and on tapping outside. Locks page scroll. Contains the booking action and phone number.
- **Language switch:** shows the language by name or code, goes to the same page in the other language, and works without a flag. Flags stand for countries, not languages.
