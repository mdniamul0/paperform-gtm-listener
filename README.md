# Paperform GTM Event Listener

**Free Google Tag Manager listener that pushes one `paperform_submit` event to the dataLayer when someone submits a Paperform form on your website.**

![Paperform GTM Event Listener](docs/banner.png)

Full guide, videos and the advanced version: **https://mdniamul.com/gtm-event-listeners/paperform-gtm-listener/**

Use it for Paperform tracking in GA4, Google Ads conversions and Meta Pixel leads. It uses the `PaperformSubmission` event that Paperform's own embed script fires after a submission is saved, so it only counts real submissions. A click on Submit with a missing required answer does not count, and neither do page changes inside the form. It works with inline, popup and full page embeds.

## What it pushes

```js
window.dataLayer.push({
  event: 'paperform_submit',
  form_id: 'contact-us',   // your form slug (data-paperform-id in the embed code)
  page_path: '/contact/'
});
```

## Built-in safety checks

- Runs once even if the code is added twice.
- Paperform's embed script only accepts messages from its own form iframe, so a message from another website cannot fire the event.
- Empty or broken event data is handled without errors.
- The same submission is not pushed twice. Paperform also fires a second event with a typo in its name (`PaperformSubmssion`); the code ignores it.

## Install (6 steps)

1. Copy the code from `paperform-gtm-listener.html`.
2. In GTM go to Tags → New → Custom HTML and paste it.
3. Set the trigger to **All Pages** (or only the pages with your Paperform forms).
4. Create a Custom Event trigger `CE - paperform_submit` with event name `paperform_submit`.
5. Add that trigger to your GA4 `generate_lead` event, your Google Ads conversion and your Meta Lead tag.
6. Send a test submission in GTM Preview, check the event shows up once, then publish.

**Good to know:** the form must be embedded on your own page with Paperform's embed code (the `data-paperform-id` div plus Paperform's embed script). Submissions on the Paperform link itself (yourform.paperform.co) cannot be seen by your GTM. If your page builder kept only a plain iframe, the free code will not fire; the advanced code has a safety net for that.

## Files

| File | What it is |
|---|---|
| `paperform-gtm-listener.html` | The listener, ready for a GTM Custom HTML tag |
| `paperform-gtm-listener.js` | The same code without `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |
| `docs/banner.png` | Banner |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/paperform-gtm-listener/#install-video
- What the advanced code collects: https://mdniamul.com/gtm-event-listeners/paperform-gtm-listener/#advanced

## Advanced version

The advanced listener adds:

- Inline, popup and full page embeds, plus a safety net for plain paperform.co iframes
- Submission ID, form address, embed mode, number of pages, answers and uploaded files
- The total on payment forms as a ready conversion value
- Email, phone, first and last name, company and address read from your Paperform questions
- SHA-256 hashed email, phone, name, city, state, zip and country for Google Ads Enhanced Conversions and Meta CAPI
- UTM source, medium and campaign, plus ad click IDs (gclid, gbraid, wbraid, fbclid, ttclid, msclkid, li_fat_id and more)
- Marketing cookies (_ga, _gcl_au, _fbp, _fbc, _uetsid, _ttp, hubspotutk and more)
- IP address and location with 3 providers, device and browser details, landing page and referrers
- `event_id` for deduplication, plus client_id, session_id and external_id
- Consent check, a PDF setup guide and a GTM import file with 105 ready Data Layer Variables

Price on request. Message me on [WhatsApp](https://wa.me/8801776485758), [book a call](https://calendly.com/mdniamul), or see the full [GTM event listener library](https://mdniamul.com/gtm-event-listeners/).

## Troubleshooting

- **No event:** the form was sent on the Paperform link, GTM is not on that page, or the page builder removed Paperform's embed script.
- **No event and a red message under a question:** Paperform did not save the submission (missing or wrong answer). That is skipped on purpose.
- **Two events per submission:** an older listener is still published, Paperform's own analytics setting also sends a conversion, or a tag also fires on a thank-you page.
- **See the raw data:** run this in the browser console on the page with the form, then submit:
  ```js
  document.addEventListener('PaperformSubmission', function(e){ console.log('Paperform submission', e.detail); });
  ```

## About

Made by **MD Niamul**, Conversion Tracking and Server-Side Tracking Specialist (GA4, GTM, sGTM, Stape Partner). Website: [mdniamul.com](https://mdniamul.com)

This is an independent listener. It is not made by or connected to Paperform.

## License

MIT. See [LICENSE](LICENSE).
