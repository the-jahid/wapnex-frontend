import Link from "next/link";
import { Note, Path, Steps, Table, type PostContent } from "../../blog/_parts/parts";

export const button: PostContent = {
  sections: [
    {
      id: "how",
      title: "How to add a WhatsApp button to your website",
      content: (
        <Steps>
          <li><strong>Type your WhatsApp number</strong> and choose a style. The preview shows the real button, so you can click it.</li>
          <li><strong>Add a message</strong> that says where the chat came from, such as “I’m on your website and have a question”.</li>
          <li><strong>Copy the code.</strong></li>
          <li><strong>Paste it into your site</strong>, using the table below to find the right place. Then open the site on your phone and press the button.</li>
        </Steps>
      ),
    },
    {
      id: "platforms",
      title: "Where to paste the code on each website builder",
      content: (
        <>
          <Table
            caption="Where the WhatsApp button code goes"
            head={["Website", "Where to paste it", "Good to know"]}
            rows={[
              ["Plain HTML", "Just before </body> on each page", "Use your shared footer file if you have one"],
              ["WordPress", "A Custom HTML block in your theme’s footer", "In a page, type /html to add the block"],
              ["Shopify", "A Custom Liquid section, or the theme code", "Not every theme has Custom Liquid. Duplicate the theme before you edit its code"],
              ["Wix", <Path key="wix">{"Settings > Custom Code"}</Path>, "Choose all pages and “Body - end”. Your site needs a connected domain"],
              ["Squarespace", "The Footer field under Code Injection", "On the Core, Plus and Advanced plans"],
            ]}
          />
          <Note title="On Wix, don’t use the Embed HTML element for a floating button.">
            That element is a closed box inside the page, so the button can’t float over the rest of the site. Use Custom Code.
          </Note>
        </>
      ),
    },
    {
      id: "style",
      title: "Which style should you choose?",
      content: (
        <>
          <ul>
            <li><strong>Round icon.</strong> Stays in the corner while people scroll. Best for shops and sites with many pages.</li>
            <li><strong>Icon and text.</strong> Also floats, but says what it does. Best when your visitors may not expect a chat.</li>
            <li><strong>Button in the page.</strong> Sits where you paste it. Best next to a price, on a contact page or at the end of a product description.</li>
          </ul>
          <p>
            Put a floating button in the left corner if a cookie notice or another chat box already sits on the right. For
            words on a light green button, the generator switches to dark text, because white on WhatsApp green is hard to read.
          </p>
        </>
      ),
    },
    {
      id: "plugin",
      title: "Code or plugin: what’s the difference?",
      content: (
        <p>
          A plugin adds its own scripts and styles to your site and needs updates. This code is a single link, so there is
          nothing to update. Choose a plugin if you want extras such as opening hours or a list of staff to chat with. If you
          only need a link for an email or a bio, use the <Link href="/tools/whatsapp-link-generator">link generator</Link>.
        </p>
      ),
    },
  ],
  faqs: [
    { q: "Is the WhatsApp button code free?", a: "Yes. It is 100% free, with no sign-up, no Wapnex branding and no limit on the number of websites." },
    { q: "Will the button slow my website down?", a: "No. It is about 2 KB of HTML with the icon drawn inside it. It loads no script, font or image from another site." },
    { q: "What happens on a computer?", a: "WhatsApp opens a page that offers the desktop app or WhatsApp Web. On a phone, the chat opens in the app." },
    { q: "Can I use it with WhatsApp Business?", a: "Yes. It works with any number on WhatsApp or WhatsApp Business, and no Meta API key is needed." },
    { q: "How do I change the number later?", a: "Make a new button and replace the old code, or change the digits after wa.me/ in the code yourself." },
    { q: "Can someone answer the chats when I’m busy?", a: "Yes. Wapnex is a free AI agent that answers on your existing WhatsApp number. It uses your prices, opening hours and other information, and there is no limit on replies." },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
    { title: "WordPress: Custom HTML block", url: "https://wordpress.org/documentation/article/custom-html/" },
    { title: "Shopify Help Center: Edit theme code", url: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code" },
    { title: "Wix: Embedding custom code on your site", url: "https://support.wix.com/en/article/wix-editor-embedding-custom-code-on-your-site" },
    { title: "Squarespace: Using code injection", url: "https://support.squarespace.com/hc/en-us/articles/205815908-Using-code-injection" },
  ],
};
