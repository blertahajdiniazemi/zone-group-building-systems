# Zone Building Systems — website (Albanian)

Website for **ZONE GROUP BUILDING SYSTEMS**: dyer automatike, kontroll i
qasjes, parking, barriera, porta, turnstile, interfon dhe sisteme teknike
për ndërtesa.

Plain HTML, CSS and JavaScript. No build tools, no dependencies, no
monthly fees — the same architecture as the Zone Real Estate site, so
anyone who can edit that one can edit this one.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

---

## Relationship to Zone Real Estate

Same DNA, different identity. What carried over: the file structure, the
one-data-file editing model, the scroll reveal system, the sticky header,
the flood-from-the-left filter buttons, the card and detail-panel
patterns, the responsive breakpoints, and the reduced-motion contract.

What changed, deliberately:

| | Zone Real Estate | Zone Building Systems |
|---|---|---|
| Palette | aubergine, magenta, amber | architectural dark teal |
| Display face | Fraunces (serif) | Archivo, slightly expanded |
| Body / utility face | Outfit + DM Mono | **unchanged** — this is the family resemblance |
| Flow rule | down and to the right | **left to right**, the direction of entry |
| Motion character | liquid, bouncy, overshooting | mechanical, damped, precise |
| Signature | the liquid gauge | the access rail |

**Flow direction: left to right.** Every animation obeys it — pulses run
rightward along the diagram wires, the capability ticker travels right,
the active filter state floods in from the left, section fills grow from
the left, the card hover line draws left to right. It is the reason the
page reads as one system rather than a pile of effects. Anything added
later should flow the same way.

**Motion is damped, not liquid.** The sibling site's easing overshoots at
`1.28` because water wobbles. Here the overshoot is `1.06`, because a
door that wobbled when it stopped would be a broken door.

**Signature: the access rail.** Down the right edge on desktop. Every
section is a control point on a circulation path; each node clears from
pending to authorised as you reach it, and the current one turns and
names its zone. It replaces the sibling site's liquid gauge in the same
screen position and the same role.

---

## The colour system

All five brand colours are declared **once**, at the top of `style.css`,
and everything else derives from them:

```css
--background: #091513;   /* page base            */
--surface:    #10201E;   /* cards, panels, forms */
--primary:    #4CB5A7;   /* actions, active states, key icons */
--secondary:  #96D6C8;   /* supporting highlights, hovers, diagrams */
--text:       #EFFAF7;   /* primary type on dark */
```

Derived tokens (`--surface-2`, `--text-mid`, `--edge`, `--primary-soft`,
`--gradient`, …) are defined in the same block. **Do not write these hex
values into components.** `verify.py` fails the build if a brand hex
appears anywhere outside `:root`.

To restyle the whole site, change those five lines.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Phone, e-mail, and every word of structured content | **Yes — this is your file** |
| `images/` | The nine system illustrations | Yes, if you have photos |
| `index.html` | Page structure and the narrative section copy | Only for section wording |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the page from `content.js` | No |
| `system.js` | The motion engine | No |
| `build-images.py` | Regenerates the illustrations | Only to redraw them |
| `verify.py` | Static checks before you publish | Run it, don't edit it |

**Where the words live.** Everything repeated or structured — systems,
process steps, access rules, form labels, error messages, footer links —
is in `content.js`. The prose inside the four narrative sections
(Kontroll i qasjes, Parking, Dyer automatike, Turnstile) sits in
`index.html`, next to the layout it was written for.

---

## Step 1 — Your contact details

At the top of `content.js`:

```js
const CONTACT = {
  displayPhone: "+383 49 588 211",   // what visitors see
  callPhone:    "+38349588211",      // what gets dialled: country code + digits
  whatsapp:     "38349588211",       // no +, no spaces — used by the form
  email:        "info@zonegroup-ks.com",
  ...
};
```

`whatsapp` and `email` are what the "Kërko ofertë" form sends to. The
production e-mail is `info@zonegroup-ks.com`.

## Step 2 — Your systems

Each of the nine cards is one block in the `SYSTEMS` list:

```js
{
  code: "S-01",
  cat: "njerez",              // njerez | automjete | menaxhim — drives the filters
  title: "Dyer automatike",
  headline: "Hyrje automatike. Lëvizje më e lehtë.",
  summary: "Rreshti i shkurtër në kartelë.",
  image: "images/dyer-automatike.svg",
  details: "Teksti i gjatë kur hapet paneli.",
  points: ["Çfarë përfshihet…"],
  applications: ["Ku aplikohet…"]
},
```

- **To add one:** copy a block from `{` to `}` including the comma,
  paste, change the values.
- **To remove one:** delete the whole block and its comma.

The `cat` value must be one of the three in `SYSTEM_FILTERS`, or the
filter buttons will not find that card.

## Step 3 — Photos

The site ships with drawn illustrations so it looks finished straight
away. To use real photographs of your own installations:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `dyer-hotel.jpg`, not `dyer hotelërie.jpg`.
3. Change that system's `image:` line to match exactly.

Resize photos to about 1600px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

Good subjects: automatic sliding doors in a real lobby, access readers on
a wall, parking entrances, barriers, gates, speed gates, and clean
controller cabinets. Avoid stock "cybersecurity" imagery — floating
padlocks and glowing fingerprints undercut the technical credibility the
rest of the page is doing work to build.

## Step 4 — Redrawing the illustrations

The nine SVGs are generated, not hand-edited:

```bash
python3 build-images.py
```

Edit the shapes in `build-images.py` and rerun it. They share one visual
language — elevation view, blueprint grid, one teal light source, thin
line-art architecture, small entry-status indicators — so keep new ones
in that language or they will not sit together.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Access rail | Right edge, desktop | Nodes clear as you pass their section; the current one names its zone. |
| Access cycle | Hero diagram | One 14s loop: person identifies, door opens, then vehicle identifies, barrier lifts. One thing moves at a time. |
| Reveal | All content | Rises 22px and sharpens from a 6px blur, staggered by `data-delay`. |
| Ticker | Under the hero | Capability strip travelling right; pauses on hover. |
| Filter flood | Systems filters | Active state floods in from the left. |
| Card line | Card hover | A teal rule draws across the top edge, left to right. |
| Flow track | "Nga hyrja deri te kontrolli" | The rail fills and the five nodes light in sequence when the section arrives. |
| Connection lines | Integration section | Fourteen paths draw themselves once, staggered, as connections being made. |
| Wordmark | Header and footer | Two door leaves that part and close, forever. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place, the door drawn open and the barrier drawn raised —
nothing gets stuck invisible or mid-movement.

### Tuning it

All in `style.css`, at the top in `:root`:

- `--settle` — the easing curve. Raise the third number (currently
  `1.06`) for a springier feel; it is deliberately low.
- `--primary` / `--secondary` — the two teals, everywhere.

To calm the background further, lower `opacity` on `.field__mass--a`
(currently `0.13`). To slow the ticker, raise the `44s` on
`.ticker__row`. To switch the hero cycle off entirely, remove the
`animation` lines under `/* --- the 14s cycle --- */`.

---

## The quote form

There is no server, so the form does not e-mail anything by itself. It
validates the input in Albanian, composes a formatted request, and hands
it to **WhatsApp** (primary button) or to the visitor's **mail client**
(secondary button). The prepared text stays on screen with a copy button
in case the hand-off is blocked by a pop-up blocker.

If you later want submissions to arrive without the visitor pressing send
in another app, a form endpoint such as Formspree drops in at the
`form.addEventListener("submit", …)` handler in `script.js` — the
composed text is already built for you by `compose()`.

Nothing about visitors is collected or stored by the site itself.

---

## Before you publish

```bash
python3 verify.py
```

It checks that every element the scripts reach for exists, that every
in-page link resolves, that every image is present, that no CSS variable
is used before it is declared, that the JavaScript parses, and that no
brand hex has escaped `:root`.

## Putting it online with GitHub Pages (free)

1. Create a new **public** repository, e.g. `zone-building-systems`.
2. Upload all these files, keeping `images` as a folder.
3. **Settings → Pages**, source `Deploy from a branch`, branch `main`,
   folder `/ (root)`. Save.
4. Live in a minute or two at
   `https://building-systems.zonegroup-ks.com/`

### Official domain

1. The repository already includes a `CNAME` file containing the official host:
   `building-systems.zonegroup-ks.com`
2. Point the subdomain at GitHub Pages using the records in their guide:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. Back in **Settings → Pages**, confirm `building-systems.zonegroup-ks.com` and tick **Enforce
   HTTPS** once it appears.

## Making updates later

Edit `content.js`, upload it, done. You can edit it directly on GitHub —
click the file, click the pencil, edit, commit. The live site updates
within a minute or two.

## Security

- GitHub Pages serves over HTTPS automatically.
- No database, no login, no server code, so the usual ways sites get
  broken into do not apply.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://building-systems.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
