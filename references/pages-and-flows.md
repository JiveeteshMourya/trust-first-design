# Pages and flows

**Contents**

1. Outline first
2. Rhythm rules
3. Home: choose a spine
4. Landing page for ads
5. Services overview and service page
6. City page
7. Lookup page
8. Track record page
9. Booking and thank-you
10. Articles
11. Legal, 404, error
12. The booking flow
13. Project structure

## 1. Outline first

Write this table before any code. It takes five minutes and prevents most rebuilds.

| #   | Visitor's question       | Section and layout     | Ground  | Strong colour? | Way onward |
| --- | ------------------------ | ---------------------- | ------- | -------------- | ---------- |
| 1   | Am I in the right place? | Hero, tool first       | ground  | button only    | lookup     |
| 2   | Who are they?            | Statement and portrait | surface | no             | none       |
| …   |                          |                        |         |                |            |

## 2. Rhythm rules

Check the outline against these:

- Neighbouring sections differ in layout **and** in density. After a grid comes something open, and after text comes something to look at.
- Grounds alternate, or neighbours are clearly separated by space.
- Two to four strong brand areas, spread over the page. Footer and trust strip count.
- Each section opens in the way its content asks for: centred heading, left rail, heading inside the visual, or no heading. Use at least three kinds of opening on a long page.
- One signature moment in the first two screens, one echo later.
- A way to book within every two screens of scrolling. Not a button in every section.
- 6–9 sections on a home page. Above that, something belongs on its own page.
- Cut any section whose removal would leave no question unanswered.

## 3. Home: choose a spine

The reference goes hero, about, partners, certificates, prices, explanation, booking, questions. Choose another spine, based on what this client's visitors ask first:

**Price-led:** most visitors are home sellers comparing three providers.
Hero with starting price → prices → process with days → reviews → what is included → booking → questions

**Address-led:** the lookup tool exists and many visitors don't know whether they need a label.
Hero with lookup → situations ("selling, renting out, office") → understanding the label → prices → who we are → booking → questions

**People-led:** a small regional company whose strength is its advisors.
Hero with working photo → statement by the owner → process → prices → region and recent work → reviews → booking

**Business-led:** landlords, agents and offices bring most of the revenue.
Hero → sectors → track record in data → process for larger portfolios → table of prices → certification → contact person → questions

Adapt freely. The order of questions matters more than the names of the sections.

## 4. Landing page for ads

One campaign, one promise, one action. The heading repeats the promise of the ad.

Hero with price and proof → prices → process → 2–3 quotes → form → questions → closing call

- Short navigation, or only logo and phone. Keep the legal links in the footer.
- The second button in the hero scrolls to the prices.
- The same components as the rest of the site, so it feels like one company.

## 5. Services overview and service page

**Overview:** light header → services by situation or index list → "not sure which one?" with phone and lookup → related articles.

**One service:** header with fact box (price, duration, validity) → when you need it → what you get, shown as an object → process → price → questions about this service → booking with the service filled in.

## 6. City page

Only where there is something local to say.

Header with the city, travel time and starting price → typical homes here and the classes they usually reach → a recent local project → prices (same component) → local subsidies, with date of last check → questions about this city → neighbouring cities.

Build these from data with the shared components. Don't copy the FAQ, cards or headings into the page file. In the reference that led to different corners, label styles and colours per page.

## 7. Lookup page

The tool is at the top, with almost nothing above it. Below it: what the result means, the scale, what to do with an old or missing label, questions. After a result, the page is about that home, so the explanation moves down.

## 8. Track record page

Header with one summarising sentence → 4–6 findings with charts → map or regions → method: where the figures come from and up to which date → action for professional customers.

## 9. Booking and thank-you

**Booking page:** the form starts in the first screen. Short header. Summary of service and price if known. Phone and WhatsApp beside it.

**Thank-you page:** own URL, not indexed, reached only after sending. It answers "did it work, and what now?":

- Confirmation in plain words, with what was requested
- What happens next and when, in 2–4 steps
- How to prepare: documents, access to the attic, meter cupboard
- How to change something or ask a question

No new sales pitch here. The customer has just said yes.

## 10. Articles

**Overview:** one highlighted article, the rest as a list or grid with title, summary and date. Search or topics only from about 15 articles.

**Article:** column of about 700 px, body 17–18 px, clear subheadings, short answer at the top, date of last update, author with qualification. One action halfway or at the end that fits the topic. Style all elements that the CMS can produce: lists, tables, quotes, images with captions, links.

## 11. Legal, 404, error

- **Legal:** narrow column, numbered headings, table of contents, date. The same type as articles.
- **404:** say it in one sentence. Give the four most useful pages and the phone number. A good place for a small wink with the signature.
- **Error:** what happened, try again, contact. Never a technical message.

## 12. The booking flow

This is the best piece of UX in the reference. Keep the behaviour, in your own design.

1. Every booking action calls one function: `book({ serviceId, optionId, price, source })`.
2. The choice is stored in one provider around the app, and in the URL (`?service=…&option=…`), so that it survives a reload and can be used in ads and emails.
3. If there is a form on the current page, scroll to it smoothly and focus its heading. Otherwise go to the booking page.
4. The form shows the choice as a summary with "change", and does not ask for it again. If nothing was chosen, for example after the button in the header, the form asks for it as its first question. Never pre-select a service or price.
5. If they choose another option later, only the choice changes. **Everything they already typed stays.**
6. After sending: thank-you page in the same language. Clear the stored choice.

```tsx
type Choice = { serviceId: string; optionId?: string; price?: number; source: string };

const book = useCallback(
  (choice: Choice) => {
    setChoice(choice);
    const form = document.getElementById(BOOKING_ID);
    if (!form) return router.push(bookingUrl(lang, choice));
    form.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    form.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true }); // h2 has tabIndex={-1}
  },
  [lang, router]
);
```

Pass ids, not translated names, so switching language or rewording a label never breaks a booking. Take the final price from your own price data on the server, not from the browser.

Render booking buttons as real links to `bookingUrl(...)` and add the scroll behaviour on click. They then work without JavaScript and can be opened in a new tab.

## 13. Project structure

A structure that has proven itself for this kind of site:

```
src/
  app/                    routes only: metadata plus one feature component
  features/<page>/        composes sections into a page, with page copy
  components/ui/          Button, Reveal, Accordion, Field, Price, SectionHeading
  components/sections/    Hero, Prices, Process … each with its translations file
  components/layout/      Header, Footer, TrustStrip
  lib/business.ts         name, phone, address, proof figures: the single source
  lib/prices.ts           options by id, without text
  i18n/                   languages, route map, helpers
DESIGN.md                 identity decisions
```

Sections receive content and callbacks as props, so that the landing page can use the same price section with another heading. Structured data (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`) is generated from the same files as the visible content, so the two can't contradict each other.
