# Content: what is shown, how much, in what words

The reference feels effortless mainly because there is so little to read and it is always in the same place. Treat the length limits below as layout rules.

**Contents**

1. Length limits
2. The pattern of a section
3. Headings
4. Numbers and prices
5. Buttons
6. Proof and honesty
7. Voice
8. Languages
9. Industry facts to verify

## 1. Length limits

| Element         | Limit                                  |
| --------------- | -------------------------------------- |
| Hero heading    | 4–9 words                              |
| Hero text       | 1–2 sentences, 25 words                |
| Section heading | 3–9 words                              |
| Section intro   | 1 sentence, 2 at most, 25 words        |
| Card heading    | 1–4 words                              |
| Card text       | 8–16 words, two or three lines         |
| List point      | 2–6 words, same grammar in each        |
| Process step    | 1–3 word title and one sentence        |
| Statistic label | 1–3 words                              |
| FAQ question    | As the customer would ask it           |
| FAQ answer      | 2–3 sentences, answer in the first one |
| Button          | 2–5 words                              |
| Customer quote  | 15–35 words, one concrete detail       |

If the content does not fit, the answer is fewer words or a link to a deeper page, not smaller text.

Grids work in sets of 3, 4 or 6. If there are five things, drop the weakest or use a list, which can be any length. Don't pad to fill a grid.

## 2. The pattern of a section

1. **Heading:** the takeaway, not the topic.
2. **One sentence** of context, only if it adds something.
3. **The evidence:** prices, steps, scale, photo, quotes. It takes most of the space.
4. **The way onward:** one button or link, if this is a point where someone might be ready.

Test: read only the headings down the page. They should tell the whole story, in order.

## 3. Headings

Say something that would be false or odd on another company's site.

| Weak          | Better                               |
| ------------- | ------------------------------------ |
| Our services  | What do you need a label for?        |
| About us      | Four advisors, all based in [region] |
| Pricing       | What your label costs                |
| Why choose us | What is included, and what is not    |
| Contact       | Pick a moment that suits you         |

Use sentence case. Skip slogans that could sit on any website ("Your partner in sustainability"). If sections have a small topic line above the heading, it must add information. If it repeats the heading, leave it out.

## 4. Numbers and prices

- **Exact beats rounded.** "3,418 labels registered" is believable, "3,000+" is marketing. Add a date if the number will age.
- **One source.** Keep business facts (count, rating, years, prices, phone) in one file and import them. The reference shows the same statistic in different forms on different pages, and visitors who notice trust both less.
- Format by locale: `3.418` and `€ 1.234,50` in Dutch, `3,418` and `€1,234.50` in English. Use `Intl.NumberFormat` and `toLocaleDateString` with the active language.
- Always put the VAT status next to a price: including for consumers, excluding for businesses, and say which.
- "From" only when the price really varies, with the reason close by ("depends on floor area").
- State what is included: visit, calculation, registration, certificate. Say what could cost extra.
- Three or four statistics at most in a group. Each should answer a doubt: experienced? nearby? fast? good?

## 5. Buttons

- One main action, with one wording, across the whole site: header, hero, prices, closing. It should name the outcome, such as "Plan my inspection".
- The second action is for people who are not ready: "See prices", "Check my address". Give it a quieter style.
- On cards, make the target clear to screen readers too: "Choose apartment", not four times "Apply".
- Avoid "Submit", "Click here", "Learn more".

## 6. Proof and honesty

Trust is the product, and the claims here are checkable.

- Publish only what the client can back up. No invented reviews, names, ratings, logos or counts, not even as filler. Use `[[placeholder]]`.
- Show proof with its origin: the platform's name and a link, the certifying body and certificate number, the register where an entry can be looked up.
- Put proof where the doubt is. Review score near the first button, certificate near the process, guarantee near the price, reply time near the form.
- Quotes: first name, place, kind of property, month. Specific beats glowing.
- Partner logos need permission. If there are fewer than about eight, set them still and calm. Don't loop five logos to look like twenty.
- "Lowest price", "best", "number one" need evidence, and comparative claims have legal rules. Prefer facts.

## 7. Voice

A capable advisor at the kitchen table: friendly, brief, precise. Not a ministry, and not a start-up.

- Use the customer's words first and the official term second: "The inspection (officially an _opname_)".
- Explain an abbreviation the first time it appears on each page.
- Use active sentences with the customer as the subject: "You get your certificate by email."
- Calm confidence. No exclamation marks, no false urgency, no fear about fines. State the rule and the solution.
- Admit limits where they exist. "Sold within a week? Call us, we will tell you honestly whether we can make it."

Write fresh copy from the client's brief. Don't paraphrase the reference or another competitor. Apart from the legal side, search engines rank near-duplicates poorly.

## 8. Languages

- Every visible string comes from translation files kept next to the component: `heroTranslations.ts` with a key per language and the same shape in each. Use `as const satisfies Record<Lang, unknown>` so TypeScript catches missing languages. That includes `alt`, `aria-label`, errors, dates and small words like "from".
- No language conditions inside JSX (`lang === "nl" ? … : …`). They spread fast and make a third language impossible.
- Templates for variable parts: `"Energy label in {{city}}"`, filled in by one helper.
- Write the primary language first. Then write the second one naturally, don't translate word for word.
- Dutch: choose `u` or `je` once. Compounds are one word (_energielabelspecialist_) and headings use sentence case (_Wat kost een energielabel?_, not _Wat Kost Een Energielabel?_).
- Dutch lines often run longer, with words that cannot break. Set `lang` on `<html>` so hyphenation works, and test headings at 320 px.
- Each language has its own URLs with translated slugs, and `hreflang` links between them.

## 9. Industry facts to verify

Rules for energy labels change, and so do the scale, the calculation standard and the deadlines. The European directive behind them is being revised. Before publishing any of the following, check it with the client **and** with the official source (for the Netherlands: RVO, Rijksoverheid and the national register):

- Which classes exist, for homes and for other buildings
- How long a label stays valid
- When a label is required, and the fines
- The name of the calculation standard and the register
- Minimum class for offices and rentals
- Subsidies, tax deductions and their conditions

Put the date of the last check in a comment beside the copy.
