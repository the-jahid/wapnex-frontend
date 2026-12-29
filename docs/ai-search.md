# AI search

How wapnex.com is set up to be found and described correctly by Google's AI answers, ChatGPT, Copilot, Perplexity and Claude. Started on 29 December 2026.

## The name problem

On 29 December 2026 Google's AI Overview and Bing both answered "what is wapnex" with **wapnex.in**, a paid WhatsApp API platform in India with a 3-day trial. WappNex, Wapnexa and WapNexus are close too. Bing did not show wapnex.com at all.

So every page describes the company with the same data, and says what it is not:

- `/about` answers "what is Wapnex" and compares the names. The list is `namesakes` in `src/lib/site.ts`.
- The home page has a "What is Wapnex?" section, from `site.summary` and `facts`.
- `src/lib/schema.ts` holds the structured data for the company, the site and the app. Use it on new pages instead of writing it again.
- `llms.txt` starts with the same facts and names.

Keep the wording of `site.summary` steady. Use "Wapnex (wapnex.com)" on the first mention in profiles, videos and directories too.

## Home pages by language

`/`, `/pt-br`, `/es` and `/es-mx` say the same things in words written for each country, and name each other through `homeLanguages` in `src/lib/site.ts`. Their text is in `src/lib/home-pt.ts`, `home-es.ts` and `home-mx.ts`. Meta's fee for each country comes from `rates.ts`, so it changes with the English guides.

If a fact changes in English, such as the price, the 5-minute voice notes or the 14-day rule, change it in all four.

## After a deploy

1. Set `site.lastUpdated` when the text of the home pages or `/about` has really changed.
2. Run `npm run indexnow` to tell Bing. Add a date to send only the pages changed since then.
3. In Search Console, open URL Inspection for each new page and choose **Request indexing**. Pages stuck on "Discovered - currently not indexed" need it most.

## What to check each month

- Ask Google, Bing, ChatGPT and Perplexity "what is wapnex" and "is wapnex free". Note whether they describe wapnex.com or wapnex.in.
- Ask for "free whatsapp ai chatbot without meta api key", "chatbot whatsapp gratis com ia sem api" and "chatbot para whatsapp gratis con ia". On 29 December 2026 none of them mentioned Wapnex.
- Look at the Generative AI report in Search Console.
- Reread the four other products' sites, and correct `namesakes` if they changed.

## What does not help

[Google's guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says llms.txt, special markup, cutting text into chunks and many near-identical pages don't improve its AI answers, and that mass-produced pages break its spam policy. `llms.txt` stays because other assistants can read it. Structured data stays because it says which Wapnex this is.
