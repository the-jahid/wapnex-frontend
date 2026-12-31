# Blog keywords

Research from 20, 21, 26 and 31 December 2026. Phrases come from Google autocomplete in the US and India, and for the 26 December posts also the UK, the UAE and Nigeria (31 December: the US, India, the UK and the UAE). The topics were then checked against web results and official pages. No search volumes, difficulty scores or Search Console data for wapnex.com were available, so treat the phrases as targets to test.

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
| [Free WATI alternative](https://wapnex.com/blog/free-wati-alternative) | wati alternative free, is wati free, wati free plan, aisensy alternative free, interakt alternative, manychat free alternative for whatsapp, respond io free alternative | People comparing paid tools are close to signing up. The angle is what each “free” plan leaves out |
| [AI agent not showing](https://wapnex.com/blog/whatsapp-business-ai-agent-not-showing) | whatsapp business ai agent not showing, meta business agent not available, how to activate ai agent on whatsapp business, how to connect ai to whatsapp business | Meta said “globally” in June 2026 but offers it to select businesses only, so owners who already want AI can’t find it |
| [Automate messages](https://wapnex.com/blog/automate-whatsapp-business-messages-free) | how to automate whatsapp business messages for free, whatsapp business automation free, free whatsapp automation tool, whatsapp automation without api | The app’s own tools send fixed texts, and the AI is the next step |
| [Lead generation](https://wapnex.com/blog/whatsapp-lead-generation-ai) | whatsapp lead generation, whatsapp chatbot for lead generation, whatsapp lead qualification, how to get genuine leads from whatsapp advertising | Owners who pay for ads lose money on every chat nobody answers, and the calculator shows how much |
| [Tradesmen](https://wapnex.com/blog/ai-receptionist-for-tradesmen) | ai receptionist for tradesmen, ai receptionist for plumbers, ai for electricians, free ai receptionist uk | Results are phone answering services from £29 a month. WhatsApp with photos is free |
| [Meta agent pricing](https://wapnex.com/blog/meta-business-agent-pricing) | meta business agent pricing, is meta business agent free, meta business agent whatsapp pricing, meta one whatsapp business price | Meta One went on sale in September 2026 without saying how many replies a plan includes |
| [Appointments](https://wapnex.com/blog/whatsapp-appointment-booking) | whatsapp appointment booking, whatsapp appointment booking free, whatsapp booking system free, whatsapp appointment scheduling with google calendar | Results are paid tools and n8n templates. An AI request plus Google’s free booking page costs nothing |
| [Salons](https://wapnex.com/blog/ai-receptionist-for-salons) | ai receptionist for salons, ai receptionist for hair salon, ai receptionist for nail salon, ai receptionist for spa, ai for salons | Results are paid, mostly for phone calls. The patch test questions are the part others leave out |
| [Multiple users](https://wapnex.com/blog/whatsapp-business-multiple-users) | whatsapp business multiple users, whatsapp business multiple users same number, can two people use the same whatsapp business account, whatsapp multi agent free | Owners who share a number have too many messages, which is when AI helps |
| [n8n](https://wapnex.com/blog/n8n-whatsapp-ai-agent) | n8n whatsapp ai agent, n8n whatsapp chatbot free, n8n whatsapp cost, n8n whatsapp without api, how to create whatsapp ai agent | People already building one. Status notices also start runs, which changes the real price |

The five posts of 26 December are for owners who already want a tool. The five industry posts cover the industries Google suggests first after "whatsapp chatbot for": healthcare and appointment booking, e-commerce, real estate, restaurants and education. Each one ends its set-up steps with a sign-up box, and its `cta` in `src/lib/blog.ts` names the reader's business in the panel under the post.

## Facts that go out of date

- **Meta's fees:** Meta may change rates every quarter. Update `src/app/(main)/blog/_parts/rates.ts` from the USD rate card on [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), and the 2027 answer in `_posts/chatbot-cost.tsx`.
- **Platform prices:** WATI, Interakt, respond.io and AiSensy, in `_posts/chatbot-cost.tsx`, and "from about $55 a month" in `_posts/ecommerce.tsx`. The free plans and prices of nine tools in `_posts/wati-alternative.tsx`, and WATI's $49 in its answer in `src/lib/blog.ts`. ManyChat's page refused automated reading, so its prices come from Featurebase.
- **Meta One:** the four plan prices, the unpublished free limit and the $2 per million tokens, in `_posts/meta-agent-pricing.tsx`, `_posts/ai-agent-not-showing.tsx`, `_posts/multiple-users.tsx` and `blog.ts`. The linked devices per plan (6, 8 and 10) are Jon Loomer’s figures, not Meta’s.
- **n8n:** €20 and €50 a month and the runs in each plan, in `_posts/n8n-agent.tsx` and `blog.ts`. The four runs per message are one forum user’s count.
- **Salon receptionists:** Fresha’s dollar prices come from comparison guides, because its page shows the visitor’s currency. Also GlossGenius and Goodcall, in `_posts/salons.tsx` and `blog.ts`.
- **Booking pages:** what Google Calendar, Calendly and Zoho Bookings give for $0, in `_posts/appointment-booking.tsx`.
- **Shared numbers:** four linked devices, 10 with multi-agent, 14 and 30 days, and TimelinesAI’s $35, in `_posts/multiple-users.tsx`.
- **Meta Business Agent:** who can use it and the free limit, in `_posts/ai-agent-not-showing.tsx`, `_posts/automate-messages.tsx` and `blog.ts`. Rewrite the first one if Meta opens it to everyone.
- **AI phone receptionists:** the prices of five services in `_posts/tradesmen.tsx`, and "from £29 a month" in `blog.ts`. Ofcom publishes a new Online Nation each December: update the 92%. Checkatrade's and Ofcom's sites refused automated reading, so those figures were checked through search results.
- **WhatsApp ads:** the 24% lower cost per lead, the countries without the Leads goal and the pre-filled message menu, in `_posts/lead-generation.tsx`.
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

## Guias em português (Brasil)

Research from 25 December 2026. Phrases come from Google autocomplete with `hl=pt-BR&gl=br`. Search Console had no Brazilian data for wapnex.com yet, so these are targets to test. The industries are the ones Google suggests most after "chatbot whatsapp para", "ia para whatsapp" and "automação whatsapp para", leaving out the industries of the deleted December 2026 Portuguese guides (clothing stores, marmitarias, real estate, salons and pet shops).

| Post | Main phrases | Angle |
| --- | --- | --- |
| [Advogados](https://wapnex.com/pt-br/blog/chatbot-whatsapp-para-advogados) | chatbot whatsapp para advogados, ia whatsapp para advogados, automação whatsapp para advogados, script atendimento whatsapp advogado, mensagem de saudação para clientes whatsapp advogado | The OAB's Provimento 205/2021 allows chatbots in so many words |
| [Dentistas](https://wapnex.com/pt-br/blog/secretaria-virtual-ia-para-dentistas) | secretaria ia para dentistas, ia para clínicas odontológicas, chatbot para clínica odontológica, mensagem de confirmação de consulta odontológica, confirmação de consulta whatsapp | Art. 44 of the dental ethics code limits what the bot may say about prices |
| [Estética](https://wapnex.com/pt-br/blog/ia-para-clinica-de-estetica-no-whatsapp) | ia para clínica de estética, secretaria ia para clinica de estetica, agente de ia para clinica de estetica, chatbot para clinica de estetica | Brazil is second in the ISAPS 2024 survey, and price questions arrive at night |
| [Delivery](https://wapnex.com/pt-br/blog/pedidos-pelo-whatsapp-sem-taxa-do-ifood) | taxa do ifood para restaurante, quanto o ifood cobra do restaurante, taxa do ifood 2026, robo whatsapp para delivery, chatbot whatsapp para delivery | iFood fee searches are common, and the calculator answers them |
| [Academias](https://wapnex.com/pt-br/blog/ia-no-whatsapp-para-academia) | ia para whatsapp academia, ia para atendimento academia, mensagem para alunos ausentes academia, mensagem para alunos inativos academia, mensagem para ex alunos de academia | Many "mensagem para alunos" template searches with weak results |

The guides live under `/pt-br/blog`, with their own root layout (`src/app/pt-br/layout.tsx`) so the page says `lang="pt-BR"` and the header, footer and buttons are in Portuguese. They are not translations of the English guides, so they have no hreflang alternates. The two blog indexes link to each other. The dashboard menu names stay in English in the steps, with a Portuguese gloss, because the dashboard is translated automatically for Brazilian visitors.

### Facts that go out of date

- **iFood fees:** iFood's own pages refused automated reading, so the 12% and 23% commissions, the 3.2% online payment fee (3.5% in one guide for Plano Entrega), the R$ 110 and R$ 150 monthly fees and the R$ 1,800 threshold come from MenuAqui and Brendi. Check them in `_posts/delivery.tsx` and `_parts/ifood-calculator.tsx`.
- **ISAPS:** the 2024 survey came out in June 2025. A new survey usually comes out each June. Update the figures in `_posts/estetica.tsx` and the answer in `src/lib/blog-pt.ts`.
- **Gyms:** the 14.7 million members, more than 45,000 gyms and 7% come from SGB Media's article on the 2026 HFA Global Report, in `_posts/academias.tsx` and `blog-pt.ts`.
- **WhatsApp in Brazil:** the 99%, 90%, 80% and 63% come from the Panorama Mobile Time/Opinion Box of February 2025. A new messaging edition replaces it.
- **OAB and CFO rules:** the quotes are from Provimento 205/2021 and the 2023 edition of the dental ethics code. Check them if either council changes its advertising rules.

To add a Portuguese post, add it to `src/lib/blog-pt.ts`, write its text in `src/app/pt-br/blog/_posts`, list it in `_posts/index.ts`, and save a 1600 × 840 cover as `public/pt-br/blog/<slug>.jpg`.

## Guías en español (España)

Research from 27 December 2026. Phrases come from Google autocomplete with `hl=es&gl=es`. Search Console had no Spanish data for wapnex.com yet, so these are targets to test. No study we found ranks Spanish industries by how much they use WhatsApp. These five are the ones Google suggests most after phrases such as "chatbot whatsapp para" and "ia para", checked against how many businesses INE counts in each.

| Post | Main phrases | Angle |
| --- | --- | --- |
| [Restaurantes](https://wapnex.com/es/blog/reservas-por-whatsapp-restaurantes) | reservas por whatsapp, sistema de reservas por whatsapp, chatbot whatsapp para restaurantes, no show restaurante, cuanto cobra thefork | Bookings and no-shows, with a calculator. Orders are in the English and Portuguese guides |
| [Clínicas](https://wapnex.com/es/blog/chatbot-whatsapp-para-clinicas) | chatbot whatsapp para clínicas, ia para clínicas dentales, recordatorio de citas por whatsapp gratis, mensaje para confirmar cita médica | What the AEPD's guide says about appointments by WhatsApp |
| [Peluquerías](https://wapnex.com/es/blog/booksy-precio-alternativa-gratis-whatsapp) | booksy precio, cuánto cuesta booksy al mes, alternativas a booksy, ia para peluquerías, mensaje para confirmar cita de uñas | Booksy price searches are common, and the calculator answers them |
| [Inmobiliarias](https://wapnex.com/es/blog/ia-para-inmobiliarias-whatsapp) | ia para inmobiliarias, ia para inmobiliarias gratis, chatbot inmobiliario, agente ia para inmobiliarias, cómo filtrar inquilinos | What an agency may ask before a viewing, and who pays its fee |
| [Apartamentos turísticos](https://wapnex.com/es/blog/ia-para-apartamentos-turisticos-whatsapp) | ia para apartamentos turísticos, ia para airbnb, mensaje de bienvenida para huéspedes airbnb, plantillas mensajes airbnb | Guest message templates, and why not to ask for a photo of the ID |

The guides live under `/es/blog`, with their own root layout (`src/app/es/layout.tsx`) so the page says `lang="es-ES"`. They are not translations, so they have no hreflang alternates. The Spanish and Portuguese pages share one template, `src/app/(main)/blog/_parts/local-blog.tsx`. Wapzora's Spanish posts are written for Mexico, so these stay on Spanish prices and rules.

### Facts that go out of date

- **Booksy:** 34,99 € a month, 8 € per extra employee, Boost at 30 % up to 50 €, and the card fees, all plus IVA. Check [Booksy's price page](https://biz.booksy.com/es-es/precios), then `_posts/peluquerias.tsx`, `_parts/calculators.tsx` and `src/lib/blog-es.ts`.
- **TheFork:** it does not publish its fees. The description comes from Menuveo, a competitor, and the post says so. The 3,3 % no-show rate is for 2025, from press reports, in `_posts/restaurantes.tsx` and `blog-es.ts`.
- **AEPD health guide:** marked "En revisión" in December 2026. Reread page 17 when the new edition comes out, then update `_posts/clinicas.tsx` and `blog-es.ts`.
- **WhatsApp use:** the 95,3 % is from CNMC's household panel for the second quarter of 2026, in `_posts/restaurantes.tsx`.
- **INE:** the 714.237 home sales of 2025 are provisional, in `_posts/inmobiliarias.tsx`. The 341.001 tourist homes and 96,8 million visitors are in `_posts/apartamentos.tsx`. INE publishes the year's totals each February.
- **Airbnb:** its rule on talking outside the platform, in `_posts/apartamentos.tsx` and `blog-es.ts`.
- **Laws:** boe.es could not be opened during the research, so the legal points rest on notes from Consumo, Igualdad, Interior, AESAN and the AEPD.

To add a Spanish post, add it to `src/lib/blog-es.ts`, write its text in `src/app/es/blog/_posts`, list it in `_posts/index.ts`, and save a 1600 × 840 cover as `public/es/blog/<slug>.jpg`.

## Guías en español (México)

Research from 27 December 2026. Phrases come from Google autocomplete with `hl=es-419&gl=mx`. Search Console had no Mexican data for wapnex.com yet, so these are targets to test. No study we found ranks Mexican industries by how much they use WhatsApp. These five have the most businesses in the DENUE of May 2026 among those where customers ask before they buy or book, plus steady autocomplete demand: retail (2,561,424), restaurants (740,231), beauty (310,869), vehicle repair (262,437), and dental and medical offices (162,096).

| Post | Main phrases | Angle |
| --- | --- | --- |
| [Restaurantes](https://wapnex.com/es-mx/blog/cuanto-cobra-uber-eats-rappi-didi-food-restaurantes) | cuanto cobra uber eats a los restaurantes méxico, cuanto cobra rappi de comisión a restaurantes, cuanto cobra didi food a los restaurantes, calculadora comisión rappi, recibir pedidos por whatsapp gratis | Delivery fee searches are common, and the calculator answers them |
| [Tiendas](https://wapnex.com/es-mx/blog/como-vender-por-whatsapp-con-ia) | vender por whatsapp con ia, mensajes para vender por whatsapp, qué responder cuando te preguntan el precio, cómo saber si un comprobante de transferencia es falso | Twelve messages to copy, and how to check a SPEI transfer |
| [Consultorios](https://wapnex.com/es-mx/blog/recordatorio-de-citas-por-whatsapp-consultorios) | recordatorio de citas por whatsapp gratis, mensaje para confirmar cita médica, mensaje de recordatorio de cita dental, políticas de cancelación de citas médicas | Templates, plus the privacy law of 2025 |
| [Belleza](https://wapnex.com/es-mx/blog/mensajes-y-politicas-para-citas-de-unas) | mensaje para confirmar cita de uñas, políticas de citas de uñas, anticipo para agendar cita, app para agendar citas de uñas gratis | What NOM-174 says about deposits |
| [Talleres](https://wapnex.com/es-mx/blog/cotizacion-taller-mecanico-whatsapp) | formato de cotización taller mecánico, cotización taller mecánico ejemplos, garantía taller mecánico, app para taller mecánico gratis | A quote to copy that covers what the consumer law asks for |

The guides live under `/es-mx/blog`, with their own root layout (`src/app/es-mx/layout.tsx`) so the page says `lang="es-MX"`. They are not translations of the guides for Spain, so they have no hreflang alternates. The Mexican home page answers five more searches about the product itself. Those answers are `faqsMx` in `src/lib/blog-mx.ts`, and `llms.txt` prints them too. Wapzora's Spanish posts already cover restaurant chatbots, real estate, accountants, lawyers and clothing stores for Mexico, so these stay off those searches.

### Facts that go out of date

- **Delivery fees:** [Uber Eats](https://merchants.ubereats.com/mx/es/pricing/) at 25%, 27% and 29%, and [DiDi Food](https://www.didi-food.com/es-MX/store) at 30%. Rappi publishes none: the 20% to 35% is Parrot Software's estimate. Check `_posts/restaurantes.tsx`, `_parts/delivery-calculator.tsx` and `blog-mx.ts`.
- **Tax withholding:** 2.5% ISR and half the IVA for 2027, in `_posts/restaurantes.tsx`. The Ley de Ingresos can change it every January.
- **Appointment software:** Booksy from $499, AgendaPro from $299 and $4,500 with AI agents, Doctoralia Plus $2,340. They are in `_posts/belleza.tsx`, `_posts/consultorios.tsx` and `blog-mx.ts`.
- **Kranko:** 30 cars free, then $299 a month, in `_posts/talleres.tsx`.
- **Vehicle inspection:** the 2027 calendar covers only the State of Mexico's first half. Add the second half and Mexico City when they are published, in `_posts/talleres.tsx`.
- **Chat Nube and Meta's agent:** how each one charges, in `_posts/tiendas.tsx` and `faqsMx`. Meta's agent is free up to a limit it does not publish, then [Meta One](https://about.fb.com/ltam/news/2026/09/presentamos-meta-one-un-servicio-de-suscripcion-con-mas-funciones-e-ia-para-crear-conectar-y-destacar/) from $229 a month (September 2026). WhatsApp's help pages still say it is only for "select businesses" in "limited countries". Tiendanube's page refused automated reading of the peso prices, so the post gives none.
- **Laws:** diputados.gob.mx could not be opened during the research, so the articles were read on mley.mx and NOM-174 on the Secretaría de Economía's site. The consumer law does not cover non-commercial professional services, so the clinic guide does not cite it.

To add a Mexican post, add it to `src/lib/blog-mx.ts`, write its text in `src/app/es-mx/blog/_posts`, list it in `_posts/index.ts`, and save a 1600 × 840 cover as `public/es-mx/blog/<slug>.jpg`. Keep the bottom 65 pixels of the cover empty: on a computer the short answer sits over them.

## Guides for Nigeria

Research from 29 December 2026. Phrases come from Google autocomplete with `gl=ng`, and the results and AI Overviews were read on Google with `gl=ng`. The guides are in Nigerian English: business questions typed in Pidgin, Hausa, Yoruba or Igbo got no suggestions. Each ends with its answer in Pidgin (`lang="pcm"`). No study we found ranks Nigerian industries by WhatsApp use, so these five are the ones with steady searches from owners.

| Post | Main phrases | Angle |
| --- | --- | --- |
| [Food](https://wapnex.com/en-ng/blog/how-much-does-chowdeck-charge-vendors) | how much does chowdeck charge vendors, chowdeck commission rate | Chowdeck publishes its tiers, but few pages turn them into naira. With a calculator |
| [Vendors](https://wapnex.com/en-ng/blog/how-to-know-fake-alert-whatsapp-vendors) | how to know fake alert (on opay, receipt), no refund policy in nigeria, message to customers to patronize | The AI collects receipts and never confirms payment. Many competing pages |
| [Real estate](https://wapnex.com/en-ng/blog/agency-and-agreement-fees-in-lagos) | agency and agreement fees in lagos, lagos tenancy law 2026, real estate whatsapp message template | Written for agents. Other results are for tenants |
| [Schools](https://wapnex.com/en-ng/blog/school-resumption-and-fees-reminder-messages) | second term resumption date 2027, school resumption message to parents, school fees reminder message to parents | Dates by state and messages on one page |
| [Beauty](https://wapnex.com/en-ng/blog/makeup-artist-booking-policy-nigeria) | makeup artist booking policy template, how much do makeup artists charge in nigeria | Weak results, and what section 120 of the FCCPA says about deposits |

The titles follow one pattern: the page heading starts with WhatsApp and the trade, and the Google title starts with the phrase people search and ends with the WhatsApp guide. Owners who saw the first titles took the guides to be about something other than WhatsApp.

The index at `/en-ng/blog` also answers "free WhatsApp AI chatbot in Nigeria" (`faqsNg` in `src/lib/blog-ng.ts`). Google's AI Overview said that day that bots which handle Pidgin need a trial or a paid plan. The replies in Pidgin were checked in the code, not in a live chat. There is no `/en-ng` home page, so the menu leads to the English one.

### Facts that go out of date

- **Lagos tenancy bill:** passed on 4 December 2026 and not signed by 26 December. When it is signed, update `_posts/property.tsx`, `blog-ng.ts` and the first choice in `PackageCalculator`. The ban on caution and inspection fees rests on the housing adviser's words in May 2025.
- **Resumption dates:** second term 2027. Change the table, title and messages for third term in April (Lagos: 3 May 2027), then each term. Most dates come from MySchoolHQ and NaijaSabi, not from the ministries.
- **Chowdeck:** the 15%, 20% and 30% tiers and the 1% withdrawal fee, in `_posts/food.tsx` and `ChowdeckCalculator`. TechCabal's 10% to 30% was read in search results, not on its page.
- **Chatbot prices:** DMly from ₦29,000 a month and Edubeta from ₦250,000, in `faqsNg`.
- **Makeup prices:** Fresha's Lagos listings, and the studios' deposits on Beacon's page.

To add a guide, add it to `src/lib/blog-ng.ts`, write its text in `src/app/en-ng/blog/_posts`, list it in `_posts/index.ts`, and save a 1600 × 840 cover as `public/en-ng/blog/<slug>.jpg`.
