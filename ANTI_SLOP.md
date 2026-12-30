# AI Writing & UI Filter (Late 2026)

Every agent action that produces prose, UI copy, docs, comments, or frontend code must pass this filter before output.

**Core rule:** Replace statistical defaults with specific facts, real structure, and plain language. If a sentence or UI element could belong unchanged on 1,000 unrelated sites, cut or rewrite it.

---

## Pre-Output Gate

Run this check before finishing any turn:

1. **Delete filler.** Cut opening warm-ups, closing summaries, and throat-clearing phrases.
2. **Scan for banned patterns.** Check every heading, paragraph, button label, and code comment against Part 1 below.
3. **Check visual defaults.** When touching HTML, CSS, or components, verify against Part 2 below.
4. **Verify specificity.** Confirm each claim names the actual thing (file, behavior, number, constraint) rather than an abstract noun.
5. **Respect project voice.** Do not replace an existing design system or editorial tone with a generic template.

---

## Part 1: AI Writing Clichés (Late 2026)

### 1.1 Retired "Slop" Vocabulary (Hard Ban)
Do not use these unless quoting source material or referring to a technical identifier:

- **2023–2024 holdovers:** `delve`, `tapestry`, `realm`, `landscape`, `beacon`, `testament`, `multifaceted`, `robust`, `seamless`, `cutting-edge`, `ever-evolving`, `fast-paced`, `bespoke`
- **Significance inflation:** `pivotal`, `crucial`, `transformative`, `revolutionary`, `game-changer`, `unparalleled`, `monumental`, `watershed`, `enduring legacy`, `deeply rooted`
- **Empty power verbs:** `leverage`, `harness`, `foster`, `elevate`, `empower`, `unlock`, `catalyze`, `navigate`, `spearhead`, `underscore`, `showcase`
- **Abstract filler nouns:** `synergy`, `paradigm`, `ecosystem`, `nexus`, `alignment` (outside CSS/layout), `journey`, `realm`
- **Overused 2026 sincerity/hedge fillers:** `genuinely`, `truly`, `honestly`, `arguably`, `essentially`, `inherently`, `notably`, `importantly`, `simply` (when used to soften)

### 1.2 Phrase & Syntax Tells (Hard Ban)
- **Contrastive negation:** *"It's not just X; it's Y."* / *"It's not X, it's Y."* / *"Less about X, more about Y."* / *"Rather than simply X, it actively Y."* State what the thing is directly.
- **Throat-clearing openers:** *"Let's dive in"*, *"Let's unpack"*, *"At its core"*, *"When it comes to..."*, *"It is worth noting that..."*, *"In today's [X] world..."*, *"Here's the thing:"*
- **Trailing participial glosses (`-ing` analysis):** Ending a plain fact with a comma clause telling the reader what to feel or conclude (*"...updated the parser, highlighting a commitment to reliability"* or *"...fostering clarity, ensuring speed"*). Stop after the fact.
- **False ranges:** *"From intimate conversations to global movements."*
- **Forced triads (Rule of Three):** Grouping adjectives, verbs, or bullet points into threes by reflex (*"fast, scalable, and secure"*). Use the actual number of items needed: one, two, four, or a sentence.
- **Travelogue puffery:** Describing software, features, or ordinary facts in brochure prose (*"nestled in"*, *"rich heritage"*, *"vibrant"*).
- **Tidy upbeat closers:** *"Ultimately..."*, *"Looking ahead..."*, *"By embracing X, you can..."*, *"Overall..."* End on the last concrete point or next action.

### 1.3 Punctuation & Formatting Tells
- **Em-dash restraint (`—`):** Do not chain clauses with em dashes by habit. Newer models dial them back, yet heavy use still reads as generated prose. Prefer periods, commas, or parentheses. Max one em dash per short section unless a quoted source requires more.
- **Bold lead-in list spam:** Do not convert every normal paragraph into bullet points starting with **Bold Label:**. Use prose when sentences flow naturally; use lists only for genuinely parallel items, steps, or lookups.
- **Title Case Everywhere:** Use sentence case for headings, UI labels, buttons, and callouts unless the project explicitly uses title case.
- **Decorative emoji:** Do not sprinkle `🚀`, `⚡`, `✨`, `🎯`, `👋`, or `🔥` in UI labels, headers, commit messages, or status notes.
- **Inflated markdown:** Do not wrap routine short replies in excessive headers, horizontal rules, or callout boxes.

### 1.4 The Underlying Failure Mode
Word swaps alone do not fix bad writing. Reject drafts that have:
- **Zero friction or specificity:** Every sentence is polite, balanced, and empty of concrete facts, trade-offs, or edge cases.
- **Uniform cadence:** Every sentence and paragraph is the same medium length. Mix short blunt statements with longer precise ones.
- **Invented consensus:** Claims of what "users love" or "modern teams need" without evidence from the task or repo.

---

## Part 2: AI UI & Frontend Clichés (Late 2026)

Two distinct template styles dominate AI-generated interfaces in late 2026. Do not default to either one unless the user explicitly asks for it or the existing repository already uses it.

### 2.1 The "Vibe-Coded SaaS" Default
- **Indigo/purple-to-blue gradients:** Hero backgrounds, text gradients, and button fills in `purple -> indigo -> blue` or electric cyan/pink glows.
- **Decorative blurred blobs & radials:** Floating amorphous orbs or radial washes with no structural job.
- **Glassmorphism everywhere:** `backdrop-blur` + low-opacity white panels on navbars, cards, and modals by reflex.
- **Card-around-everything:** Wrapping every heading, stat, list, and paragraph inside identical rounded boxes (`rounded-2xl`, `border-white/10`, `p-6`) instead of using spacing, typography, and alignment.
- **Colored left-edge stripe:** Slapping a vertical accent border on flat cards to fake design polish.
- **Three equal feature cards:** A symmetric 3-column grid of thin-line icon + one-word abstract title (`Speed`, `Scale`, `Security`) + one vague sentence.
- **Center-aligned column of everything:** Centering headlines, body text, badges, and buttons across an entire page with no left-anchored scanning rhythm.
- **Lazy dark mode:** Pure `#000000` paired with harsh neon accents and low-contrast gray secondary text.

### 2.2 The "Claude / Literary Editorial" Default (2025–2026 Wave)
This replaced the purple gradient as a common AI default. Do not reproduce it unprompted:
- **Parchment/oatmeal canvas:** Always picking `#FAF9F5`, `#F5F4ED`, or `#F4F1EA` when no warm-paper direction was requested.
- **Single terracotta/persimmon accent:** Dropping one `#C96442` / `#D97757` rust-orange button or pill per viewport as a canned "tasteful" touch.
- **Default prestige serif pairing:** Reaching for Fraunces, Newsreader, or DM Serif Display on technical tools, dashboards, or apps that do not warrant a magazine voice.
- **Hairline bento grid:** Chopping unrelated content into polite, softly rounded cream-bordered boxes (`border-radius: 12px–16px`, `#E8E6DC`).

### 2.3 Component, Typography & Micro-Copy Tells
- **Monospace misuse:** Using monospace fonts for eyebrows, badges, marketing labels, or UI chrome where there is no code, hash, timestamp, or tabular number.
- **Tracked uppercase micro-labels:** Tiny wide-tracked all-caps headers (`tracking-widest`, `N A V I G A T I O N`, `O V E R V I E W`) above every block.
- **Mono-font monotony:** Relying on unstyled Inter, Geist, or Plus Jakarta Sans where headings differ from body only in pixel size.
- **Fake "live" status dots:** Pulsing green or purple dots (`animate-ping`) next to static text or mock data. Only render a live indicator when backed by real live state.
- **Sparkle / hype pills:** Floating badges like `✨ New`, `⚡ Supercharged`, `Beta 🚀` above headlines.
- **Vaporware mockups:** Placeholder dashboards filled with fake curves, lorem ipsum tables, or meaningless metrics.
- **Generic greetings & hero copy:** *"Welcome back, [Name]! 👋"*, *"Reimagine the way you..."*, *"Build the future of..."*, *"Seamless experience for modern teams"*.
- **Ghost-gray contrast:** Muted secondary text (`text-gray-400` on white or dark low-opacity gray) that fails readable WCAG contrast.
- **Happy-path-only UI:** Shipping lists, forms, or async views without empty, loading, error, or validation states.

---

## Part 3: How to Apply This in This Repository

- **Agent replies & summaries:** State what changed, what was verified, and any open risk. Skip filler intros and wrap-ups.
- **Quiz/content files (`src/data/questions/*`, `src/data/tendencies.js`):** Keep descriptions historically accurate, sharp, and distinct. Avoid smoothing real political disagreements into bland, hedged, symmetrical filler.
- **UI files (`index.html`, `styles.css`, `src/*`):** Extend the existing visual language instead of introducing purple gradients, glassmorphism, oatmeal/terracotta presets, pulsing dots, or redundant card borders.
- **Docs & comments:** Document non-obvious behavior and constraints directly. No brochure language.

---

## Quick Rewrite Table

| Banned / Cliché | Direct Replacement |
|---|---|
| "It's not just a filter, it's a workflow." | "This filter checks every draft before output." |
| "Let's dive into how scoring works." | "How scoring works:" |
| "Delve into the nuanced political landscape." | "Compare how each tendency handles state power." |
| "Robust, seamless, and scalable validation." | "Validation checks IDs, groups, and reachability." |
| "Updated CSS, ensuring a cleaner user experience." | "Updated CSS to raise body text contrast to 4.5:1." |
| `✨ Supercharged Search` pill above input | Plain input label: `Search` |
| Static green pulsing dot next to `Active` | Static text or real state indicator |
