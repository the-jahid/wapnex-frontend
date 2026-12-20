# Blog keywords

Research from 20 December 2026. Phrases come from Google autocomplete in the US and India. The topics were then checked against web results and official pages. No search volumes, difficulty scores or Search Console data for wapnex.com were available, so treat the phrases as targets to test.

| Post | Main phrases | Why this topic |
| --- | --- | --- |
| [Take orders](https://wapnex.com/blog/take-orders-on-whatsapp) | how to take orders on whatsapp, whatsapp ordering system free, whatsapp order management | WhatsApp started removing order tools from the Business app on 15 November 2026 |
| [Turn off AI](https://wapnex.com/blog/turn-off-ai-in-whatsapp-business) | how to turn off ai in whatsapp business, disable business ai whatsapp, meta business agent whatsapp disable | Many variants of one question, answered mostly by small sites |
| [Chatbot cost](https://wapnex.com/blog/whatsapp-chatbot-cost) | how much does whatsapp chatbot cost, whatsapp api pricing october 2026, whatsapp business api cost calculator | Meta has charged for replies since 1 October 2026, and new rates start on 1 January 2027 |
| [ChatGPT](https://wapnex.com/blog/chatgpt-on-whatsapp) | can i use chatgpt on whatsapp, chatgpt whatsapp not working, how to connect chatgpt to whatsapp business | News articles say it is gone, but it is back for EEA and Türkiye numbers |
| [Groups](https://wapnex.com/blog/add-ai-bot-to-whatsapp-group) | how to add ai to whatsapp group, how to add bot to whatsapp group, whatsapp group bot free | Weak results, and Wapnex supports groups |

## Facts that go out of date

- **Meta's fees:** Meta may change rates every quarter. Update `src/app/(main)/blog/_parts/rates.ts` from the USD rate card on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), and the 2027 answer in `_posts/chatbot-cost.tsx`.
- **Platform prices:** WATI, Interakt, respond.io and AiSensy, in `_posts/chatbot-cost.tsx`.
- **ChatGPT countries:** [OpenAI's help page](https://help.openai.com/en/articles/10193193-1-800-chatgpt-calling-and-messaging-chatgpt-with-your-phone) lists where it works.
- **WhatsApp menus:** the steps for Meta Business Agent and Meta AI follow the WhatsApp Help Center pages listed under each post.

Change the post's `updated` date in `src/lib/blog.ts` only when its text has really changed.

## Adding a post

1. Add it to `src/lib/blog.ts`. The menu pages, sitemap, `llms.txt` and structured data read from there.
2. Write its text in `src/app/(main)/blog/_posts` and list it in `_posts/index.ts`.
3. Save a 1600 × 840 cover as `public/blog/<slug>.jpg`.
