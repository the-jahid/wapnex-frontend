# Free tools

Five free WhatsApp tools under `/tools`, built on 1 January 2027 to bring search visitors who can then sign up. They run in the browser: nothing typed is sent to a server, so they cost nothing to run.

| Page | Main phrases |
| --- | --- |
| `/tools/whatsapp-link-generator` | whatsapp link generator, wa.me link generator, whatsapp link with message, whatsapp link generator for google my business |
| `/tools/whatsapp-chat-button-generator` | whatsapp chat button generator, whatsapp button html code, whatsapp chat button on website html code free |
| `/tools/whatsapp-auto-reply-generator` | whatsapp auto reply generator, whatsapp auto reply message sample copy and paste, whatsapp away message example |
| `/tools/whatsapp-qr-code-generator` | whatsapp qr code generator free, whatsapp qr code generator with logo free, whatsapp qr code for business |
| `/tools/whatsapp-direct-message` | whatsapp direct message without saving number, send whatsapp without saving number |

Phrases come from Google autocomplete in the US, India, the UK and Nigeria on 1 January 2027. No search volumes were available.

## Where things are

- `src/lib/free-tools.ts`: names, titles, descriptions and short answers. The index, home page, sitemap and `llms.txt` read from it.
- `src/app/(main)/tools/_tools`: the forms. `_content`: the guide under each form.
- `src/lib/whatsappLink.ts`: makes the links and reads phone numbers.

To add a tool, add it to `free-tools.ts`, then add its form and text to `_content/index.tsx`. Set `updated` when a page's text really changes.

## Facts that can go out of date

- WhatsApp's link format, and whether it starts to accept usernames.
- Greeting messages go out again after 14 days, and the menu names in the WhatsApp Business app.
- Where Wix, Shopify, Squarespace and WordPress take custom code, and on which plans.
- Google Business Profile offers a WhatsApp chat link only in some regions.
