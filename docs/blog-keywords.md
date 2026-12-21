# Blog keywords

Research from 20 and 21 December 2026. Phrases come from Google autocomplete in the US and India. The topics were then checked against web results and official pages. No search volumes, difficulty scores or Search Console data for wapnex.com were available, so treat the phrases as targets to test.

| Post | Main phrases | Why this topic |
| --- | --- | --- |
| [Take orders](https://wapnex.com/blog/take-orders-on-whatsapp) | how to take orders on whatsapp, whatsapp ordering system free, whatsapp order management | WhatsApp started removing order tools from the Business app on 15 November 2026 |
| [Turn off AI](https://wapnex.com/blog/turn-off-ai-in-whatsapp-business) | how to turn off ai in whatsapp business, disable business ai whatsapp, meta business agent whatsapp disable | Many variants of one question, answered mostly by small sites |
| [Chatbot cost](https://wapnex.com/blog/whatsapp-chatbot-cost) | how much does whatsapp chatbot cost, whatsapp api pricing october 2026, whatsapp business api cost calculator | Meta has charged for replies since 1 October 2026, and new rates start on 1 January 2027 |
| [ChatGPT](https://wapnex.com/blog/chatgpt-on-whatsapp) | can i use chatgpt on whatsapp, chatgpt whatsapp not working, how to connect chatgpt to whatsapp business | News articles say it is gone, but it is back for EEA and Türkiye numbers |
| [Groups](https://wapnex.com/blog/add-ai-bot-to-whatsapp-group) | how to add ai to whatsapp group, how to add bot to whatsapp group, whatsapp group bot free | Weak results, and Wapnex supports groups |
| [Clinics](https://wapnex.com/blog/whatsapp-ai-receptionist-for-clinics) | ai receptionist whatsapp, ai receptionist for clinics, whatsapp chatbot for healthcare, whatsapp business for doctors, whatsapp automation for doctors, whatsapp chatbot for appointment booking | Healthcare is Google's first "whatsapp chatbot for" suggestion, and "AI receptionist" results are mostly voice bots |
| [Real estate](https://wapnex.com/blog/whatsapp-ai-agent-for-real-estate) | whatsapp ai agent for real estate, whatsapp chatbot for real estate, whatsapp automation for real estate, real estate follow up message, whatsapp greeting message for real estate, ai for real estate leads | "AI agent" wording is new in the suggestions, and template searches have weak results |
| [Restaurants](https://wapnex.com/blog/whatsapp-ordering-system-for-restaurants) | whatsapp ordering system for restaurants, whatsapp automation for restaurants, how much commission does zomato take, zomato commission calculator, swiggy commission, direct ordering system for restaurants | Commission searches are common in India, and the calculator answers them |
| [E-commerce](https://wapnex.com/blog/whatsapp-ai-agent-for-ecommerce) | whatsapp ai agent for ecommerce, whatsapp chatbot for ecommerce, whatsapp automation for ecommerce, whatsapp chatbot for shopify | The Business app lost its order tools in November 2026, and API replies are charged since October 2026 |
| [Education](https://wapnex.com/blog/whatsapp-chatbot-for-schools-and-coaching) | whatsapp chatbot for education, whatsapp for schools, whatsapp business for schools, ai chatbot for school, whatsapp coaching centre | Admissions peak from January to April in India, and the 2024 coaching guidelines limit what a bot may promise |

The five industry posts cover the industries Google suggests first after "whatsapp chatbot for": healthcare and appointment booking, e-commerce, real estate, restaurants and education. Each one ends its set-up steps with a sign-up box, and its `cta` in `src/lib/blog.ts` names the reader's business in the panel under the post.

## Facts that go out of date

- **Meta's fees:** Meta may change rates every quarter. Update `src/app/(main)/blog/_parts/rates.ts` from the USD rate card on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), and the 2027 answer in `_posts/chatbot-cost.tsx`.
- **Platform prices:** WATI, Interakt, respond.io and AiSensy, in `_posts/chatbot-cost.tsx`, and "from about $55 a month" in `_posts/ecommerce.tsx`.
- **ChatGPT countries:** [OpenAI's help page](https://help.openai.com/en/articles/10193193-1-800-chatgpt-calling-and-messaging-chatgpt-with-your-phone) lists where it works.
- **WhatsApp menus:** the steps for Meta Business Agent and Meta AI follow the WhatsApp Help Center pages listed under each post.
- **Delivery-app commission:** Uber Eats (fees table in its US merchant terms), DoorDash's plan rates, New York City's fee caps and the reported Zomato and Swiggy range, in `_posts/restaurants.tsx`. The Zomato and Swiggy figures are press reports from 2025, not published rates.
- **Cash on delivery:** the Meesho figures in `_posts/ecommerce.tsx` come from ClickPost's page, which is updated as Meesho reports.
- **Home buyers:** NAR publishes a new Profile of Home Buyers and Sellers each November. Update the 88% and 91% in `_posts/real-estate.tsx`.
- **India's data protection rules:** the clinics post says the duties on notices, security and breach reporting start in May 2027. Reword it once they apply.
- **Coaching guidelines:** states are turning the 2024 guidelines into their own laws. Check `_posts/education.tsx` against them.

Change the post's `updated` date in `src/lib/blog.ts` only when its text has really changed.

## Adding a post

1. Add it to `src/lib/blog.ts`. The menu pages, sitemap, `llms.txt` and structured data read from there. FAQ answers written as plain text also go into the page's FAQPage data.
2. Write its text in `src/app/(main)/blog/_posts` and list it in `_posts/index.ts`.
3. Save a 1600 × 840 cover as `public/blog/<slug>.jpg`.
