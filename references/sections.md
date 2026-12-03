# Section catalogue

For each section: its **job** (the visitor's doubt it removes), the **content** it needs, **layouts** to choose from, and what to **watch**. The layouts are starting points. None of them copies the reference, so stay close to them or invent your own, but don't go back to the fingerprints in `identity.md`.

Choose a layout by looking at the content and at the neighbouring sections. If the section above is a grid, make this one something else.

**Contents**

1. Trust strip
2. Navigation
3. Hero
4. Who we are
5. Partners
6. Certification
7. Prices
8. Process
9. Understanding the label
10. Numbers
11. Reviews
12. Why this company
13. Services
14. Booking
15. Questions
16. Closing call
17. Footer
18. Inner page header
19. Address lookup
20. Track record in data
21. Regions and related links

---

## 1. Trust strip

**Job:** proof before the first scroll, on every page.
**Content:** 2–4 facts of 2–5 words: review score with platform link, certificate, count, reply time.
**Layouts**

- Slim line above the navigation, one fact per quarter, hairline below
- Line directly under the hero, wider spaced, with small marks of the certifying bodies
- Part of the navigation: the score beside the phone number

**Watch:** on phones, show the one or two strongest facts and leave out the rest, rather than scrolling them past. Dark strip plus dark hero is too much.

## 2. Navigation

**Job:** orientation, and the booking button always at hand.
**Content:** logo, 4–6 links, language, phone, main button.
**Layouts**

- Logo left, links beside it, actions right
- Two rows on desktop: contact line above, links below, where only the second row sticks
- Floating bar with margins that becomes full width on scroll

**Watch:** link names say what is behind them ("Prices", not "Offer"). Mark the current page. Keep the height to 64–80 px. On phones: logo, main button, menu, and check that they fit at 320 px with the Dutch label.

## 3. Hero

**Job:** "I'm in the right place, they are real, and I know what to do."
**Content:** heading, 1–2 sentences, main button, quiet second action, one proof point, one visual. A starting price is a strong addition.

```ts
type Hero = {
  heading: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  proof: { text: string; source?: { label: string; href: string } };
  priceFrom?: { amount: number; vat: "incl" | "excl"; label: string };
};
```

**Layouts**

- **Tool first:** heading, then a postcode and house number field as the main action. Beside or below it, the signature drawing. Works well when the lookup exists
- **Full-width photo, text panel:** one wide working photo, with the text on a solid surface panel that covers a corner or sits under it. No text directly on the photo
- **Type first:** very large heading over the full width, below it three columns with text, action and proof, and then a wide image strip
- **The object:** a large certificate or scale made in HTML/SVG is the visual, with one class marked. Text takes 5 columns and the object 7
- **Choose your home:** heading, then three or four house types to pick from, each leading to its price

**Watch:** one message, no slides. The heading and the button are visible without scrolling on a 390 × 844 phone, which means keeping the top padding small and the image below the text or cropped low. If the hero offers choices instead of one button, each choice needs a visible cue (an arrow, "Choose", a button shape), because a name with a price looks like plain text. Load the main image with priority and correct `sizes`.

## 4. Who we are

**Job:** "There are real people behind this."
**Content:** 2–4 sentences, one photo of the real team or an inspection, 3–6 facts, link to more.
**Layouts**

- Wide photo with a caption naming the person and place, and text in two columns below
- Text on the left in a narrow column, and the team as a simple list: portrait, name, certificate number, region
- A first-person statement by the owner as large text, with signature and portrait

**Watch:** "a team of passionate professionals" says nothing. Names, places and numbers do. Don't repeat facts that are in the trust strip.

## 5. Partners

**Job:** "Others in the trade trust them."
**Content:** logos with permission, or names with the type of company.
**Layouts**

- Still grid, 4–6 columns, logos in one ink colour and at equal visual size
- A sentence with the names set large: "Estate agents such as A, B and C send their clients to us"
- One partner's quote with logo, and the others small beneath

**Watch:** optical size, not equal height: wide logos get lower, square ones higher. Logos on white boxes look broken on a tinted ground, so ask for transparent files. Give each logo its name as `alt`.

## 6. Certification

**Job:** "The label will be legally valid."
**Content:** certifying body, certificate number, date, scope, a way to check it, the document.
**Layouts**

- The certificate as an object: a real document preview that opens the PDF, with annotations beside it explaining what each part means for the customer
- A register-like table: body, number, valid until, "check it" link
- A single band with the mark, one sentence and the link, for when space is tight

**Watch:** use marks according to the rules of the certifying body. Link to the register entry, because it is far stronger than a logo.

## 7. Prices

**Job:** "What will it cost me?" The most visited section on these sites.
**Content:** per option: name, recognisable description, amount, fixed or from, VAT, included items, action.

```ts
type PriceOption = {
  id: string;
  audience: "home" | "business";
  amount: number;
  isFrom: boolean;
  vat: "incl" | "excl";
  featured?: boolean;
}; // names, descriptions and included items live in the translations, by id
```

**Layouts**

- **Price list:** rows with a small house drawing, name and description, a large price, and an action on the right. It reads like a menu, and it is compact and excellent on phones
- **Selector:** choose the type of building on the left, and one large panel on the right shows the price, what is included and the action. Every option has a price, so nothing is hidden behind a form
- **Table for businesses:** floor area ranges against prices, in tabular figures
- **Comparison:** two or three packages with differences in rows, only if packages really differ

**Watch**

- What is the same for all options goes **once**, beside or below the list. Repeating identical check marks on every card is noise
- Mark a most-chosen option only if it is true. Do it with a label and a tinted ground, not by making it larger
- Homes and businesses: show the home first, with a clear switch or a second block. Keep the VAT note with each
- The action passes service and price to the booking form. See the booking flow in `pages-and-flows.md`

## 8. Process

**Job:** "How much trouble will this be?"
**Content:** 3–5 steps: short title, one sentence, who does it, how long it takes.
**Layouts**

- **Timeline with days:** "Today", "Within [[x]] days", "Afterwards". Time is what people really ask about
- **Vertical track** with a photo or drawing that stays in view while the steps scroll past
- **Two lanes:** "You" and "We". It shows how little the customer has to do
- **House cross-section** with numbered points, showing what the advisor looks at

**Watch:** number the steps only if the order matters, and here it does. The last step is the result in the customer's hands, not "done". Don't promise durations that the client can't keep.

## 9. Understanding the label

**Job:** "What is this thing that I am being forced to buy?" Also valuable for search.
**Content:** the scale, what determines it (4–6 factors), how long it is valid, when it is needed.
**Layouts**

- **Large scale with one example home** marked, and text beside it: "This 1930s terraced house is class D. Roof insulation would bring it to B." Use a checked example
- **House drawing with factors**: click or tap roof, wall, glass, heating, ventilation, solar, and read two lines about each
- **Question and answer pairs** in two columns, with the scale as a full-width band between them

**Watch:** this section tends to become the longest. Keep what helps someone decide, and link to an article for the rest. Factors are content that people compare, so use a tight list rather than six icon tiles. Everything here falls under "industry facts to verify" in `content.md`.

## 10. Numbers

**Job:** "They have done this before."
**Content:** 3–4 statistics, each with value, short label, and date or source.
**Layouts**

- One very large number with a sentence, and two or three smaller ones beside it
- Numbers inside a sentence in display type: "In [[year]] we registered [[n]] labels in [[n]] municipalities"
- A row between two hairlines, left-aligned, in columns of different widths

**Watch:** the number must be right in the HTML. If you animate it counting up, let it end at the exact value and skip it for reduced motion. No plus signs after exact numbers. "EPA" or "Certified" is not a number, so don't style it as one.

## 11. Reviews

**Job:** "People like me were satisfied."
**Content:** platform, score, number of reviews, link, and 2–4 real quotes with name, place, kind of home and month.
**Layouts**

- One large quote with the photo of the house or street, and the score beside it
- Two columns: the score and link stay in view on the left, quotes as a simple list with hairlines on the right
- Quotes placed where they are relevant: one about speed beside the process, one about price beside the prices

**Watch:** publish real reviews only, word for word, with permission. If there are none yet, leave the section out. Rating stars in any colour need a text alternative ("4.6 out of 5").

## 12. Why this company

**Job:** choosing between three open browser tabs.
**Content:** 3–4 real differences, each with evidence.
**Layouts**

- **Included / not included:** two honest columns
- Statement and proof in rows: the claim large on the left, its evidence on the right (photo, document, number)
- A short letter-style text with margin notes

**Watch:** if a competitor could claim the same, it is not a reason. "Certified" is a requirement by law, so it isn't a difference.

## 13. Services

**Job:** "Do they do what I need?"
**Content:** per service: for whom, what you get, when you need it, price or price guide, action.
**Layouts**

- **By situation:** "I'm selling", "I'm renting out", "I have an office", "I want to insulate", each leading to the right service
- **Index list:** large service names as rows, with description and price, and a photo that appears beside the list on desktop
- **Main service large, others small:** 80% of customers come for one thing, so give it 60% of the space

**Watch:** alternating image-left, image-right blocks down the page become dull after the second. Use that pattern for two services at most.

## 14. Booking

**Job:** finish while the motivation is there.
**Content:** the form, what happens next, an alternative way to contact, reassurance.
**Layouts**

- **Form and "what happens next":** form in 7 columns, and beside it a summary of the choice (service, price), three short steps, phone and WhatsApp
- **Two steps:** first building and address, then contact details, with progress shown. Good for long forms
- **Panel:** the form opens over the page from any price, and closing it returns to the same place. It also needs its own page with its own URL

**Watch:** the rules for forms in `motion-and-states.md`. A map is rarely useful, because the advisor comes to the customer. The service area is a better use of that space. Keep the section calm, with one colour moment.

## 15. Questions

**Job:** remove the last doubts and save phone calls.
**Content:** 5–8 real questions, the most asked first. Include price, time, preparation, validity, cancellation.
**Layouts**

- Heading and "still have a question? Call us" in a left column that stays in view, and questions on the right
- The two most important questions fully answered at the top, and the rest as an accordion
- Grouped by moment: before, during, after the inspection

**Watch:** don't number the questions. All answers exist in the HTML when closed. Add FAQ structured data that matches the visible text. One shared component for every page.

## 16. Closing call

**Job:** one last clear way on for people who read everything.
**Content:** one sentence, the main button, phone number.
**Layouts**

- Wide photo with a solid panel
- Very large type on the brand colour, with the button in accent
- Built into the top of the footer as one block

**Watch:** leave it out if the booking form is right above it. Use a light or accent button on the brand colour.

## 17. Footer

**Job:** contact details, legal identity, links for visitors and search engines.
**Content:** logo, one line about the company, address, phone, email, hours, registration number, page links, regions, legal links.
**Layouts**

- Contact details large on the left, links in two or three quiet columns on the right
- Light footer with a hairline, if the page already ends with a dark band
- Signature drawing cropped along the top or bottom edge

**Watch:** column titles are small and quiet. Text at 4.5:1 also here. Phone and email are clickable. The registration number and legal name are required in many countries.

## 18. Inner page header

**Job:** confirm the topic and answer the main question at once.
**Content:** breadcrumb, heading, 1–2 sentences, and where possible the key fact or action.
**Layouts**

- Light header, left-aligned: heading in 7 columns, and in the other 5 a fact box (price, duration, validity)
- Photo of the subject on the right, running to the edge of the screen
- Only breadcrumb and heading, for articles and legal pages

**Watch:** keep it under about 40% of the screen height. People came for the content. Use the same component everywhere, with options.

## 19. Address lookup

**Job:** a useful answer within ten seconds, which earns trust and leads to booking.
**Content:** postcode, house number, optional addition. Result: class, kind of home, year, valid until, details, next step.
**Layouts**

- One row with fields and button, where the result replaces the space below
- Result as a document: class very large in its own colour, address as title, facts in pairs of label and value
- Result on the scale: the home marked between best and worst, with "what would improve this?"

**Watch:** all six states from `motion-and-states.md`. Lead with the meaning ("Valid until 12 March 2031, so you can sell with this label") and put technical values in a collapsed part. Expired or missing label: offer booking with the address filled in. Keep the API key on the server.

## 20. Track record in data

**Job:** show experience in a way that competitors can't copy.
**Content:** labels per class, per year, per kind of home, per region. From the client's own records.
**Layouts**

- A story in 4–6 steps: each a finding as heading, one chart and two sentences
- One large map with a list of regions beside it
- A summary at the top with the chapters below it

**Watch:** the chart rules in `visual-system.md`. Maps are heavy, so load them only when they come into view, and give the same information as a list. Don't show weak years as a triumph. Choose what is honest and relevant to the customer.

## 21. Regions and related links

**Job:** "Do they come to me?", and good internal links.
**Content:** regions or cities with their own page, and 3–6 related pages.
**Layouts**

- Names in running text, set large, separated by commas, each one a link
- Columns by province
- Plain row of links with a heading, without cards

**Watch:** link only to pages with real local content: typical homes, travel time, local subsidies, a nearby project. Pages where only the city name changes are bad for visitors and for rankings.
