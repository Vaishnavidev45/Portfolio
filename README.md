# Vaishnavi Gupta — Portfolio

My personal portfolio site. Built it from scratch instead of using a template, mainly because every template I tried ended up looking like every other template.

Live structure: a hero with a quick line-by-line intro, then About, Skills, Projects, Certifications, Hackathons, Education, and Contact — all on one page.

## Why I built it this way

I wanted something that felt like it had an actual person behind it, not a generated "developer portfolio." That meant picking my own type pairing, my own color identity (moss green + clay/rust instead of the usual indigo-on-black), and writing the copy in my own voice instead of generic resume-speak.

The animated background is a rotating 4D tesseract (a hypercube projected from 4D into 3D) rendered as a glowing particle cluster. It's there because a static dark page felt flat, and I wanted something that actually demonstrates a bit of math/graphics thinking rather than just a CSS gradient.

## Tech stack

- Plain HTML, CSS, and JavaScript — no framework, no build step
- Canvas 2D for the background animation (intentionally avoided any 3D library/CDN dependency — see note below)
- Google Fonts (Fraunces + Space Grotesk)

## Why no Three.js / WebGL library

An earlier version used Three.js loaded from a CDN for the background animation. It worked locally but silently broke in some environments because the CDN request was blocked. Since this site has no backend and no build process to bundle dependencies properly, I rewrote the entire particle animation in native Canvas 2D — same math (4D rotation, projection, perspective), zero external script dependencies. It can't fail to load because there's nothing to fetch.

## File structure

```
index.html       page markup
styles.css       all styling — theme, layout, responsive rules, animations
main.js          UI behavior — skill tabs, scroll reveals, nav highlighting,
                 mobile menu, email-copy, intro text sequencing
background.js    the tesseract particle background
```

## Running it locally

No install, no build step. Just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Sections

- **Hero** — short animated intro, then headline, CTA buttons, and quick stats
- **About** — who I am and how I think about building things
- **Skills** — tabbed categories (frontend, frameworks/APIs, tools, CS fundamentals, AWS) with animated progress bars
- **Projects** — She Raksha (women's safety routing app), Jaldristi (live water-quality monitoring with a physical TDS sensor), and ATS Resume Tracker (client-side resume-vs-job-description matcher)
- **Certifications** — AWS Cloud Practitioner and a few others
- **Hackathons** — Smart India Hackathon (national finalist), Algo Rush, WiCSCon 3.0, HackFest
- **Education** — B.Tech CSE at KIET, plus schooling
- **Contact** — email, phone, GitHub, LinkedIn, LeetCode

## Status

Actively maintained — I add a project here as soon as I ship something I'm proud of.

---

Built by Vaishnavi Gupta — [vaishnavigupta653@gmail.com](mailto:vaishnavigupta653@gmail.com)
