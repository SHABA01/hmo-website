# HMO website

A website for a health insurance company (an HMO), built with [Astro](https://astro.build) as a fast static site.

I designed and built the original for a company in Nigeria. This is a clean copy of the code with a made-up company, "Sunbird Health". Every person, price, phone number, provider and picture here is invented.

## What it does

- **Find a provider:** search a directory by name, state and plan
- **PlanFit:** choose the cover you need and see the lowest plan that fits
- **Plan comparison:** plan cards and a full benefit table, with a simpler picker on phones
- **Your path to care:** an illustrated story that moves as you scroll, with a still version for people who prefer less motion
- **News:** each post is one Markdown file, with photo galleries and a full-screen photo viewer
- **Forms:** contact and cover requests, sent by a small PHP script with simple spam checks

It works on phones, can be used with a keyboard, and most pages still work without JavaScript.

## Run it

You need Node.js 18.20 or newer.

```
npm install
npm run dev       # opens at http://localhost:4321
npm run build     # builds the finished site into dist/
```

## Where to change things

| What | File |
|---|---|
| Company name, phones, offices, menu | `src/data/site.ts` |
| Home page | `src/data/home.ts` |
| Plans, prices and limits | `src/data/benefits.json`, `src/data/plans.ts` |
| Provider directory | `src/data/providers.json` |
| People | `src/data/people.ts` |
| News posts | `src/content/news/` |
| Colours and fonts | `src/styles/global.css` |
| Where form messages go | `public/forms/send.php` |

Built by [Philip Shaba](https://github.com/SHABA01).
