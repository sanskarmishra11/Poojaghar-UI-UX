# Poojaghar — UI/UX Design System

A frontend UI/UX prototype for **Poojaghar**, an AI-powered Festival & Ritual Assistant that helps Indian families (and NRIs) perform pujas and festivals correctly, with the option to book live video-call sessions with certified Panditjis.

This repository is the **UI/UX subcomponent** of the larger Poojaghar product — focused purely on interface design, navigation flow, and the visual design system, independent of backend logic.

🔗 Live product reference: https://poojaghar-719369704160.asia-southeast1.run.app

## Use Case

Design and prototype a clean, culturally-resonant, mobile-first interface covering the app's core user journeys:

- **Home dashboard** — quick access to core features + upcoming festival reminder
- **AI Ritual Guide** — browse rituals filtered by region/language
- **Festival Calendar** — auspicious dates at a glance
- **Samagri List** — interactive checklist of puja items
- **Live Panditji Booking** — browse and book certified priests
- **Kids Learning Mode** — playful, simplified cultural content for children
- **Profile / Premium upsell**

## Tech Stack

- HTML5
- CSS3 (custom design tokens / design system via CSS variables)
- Vanilla JavaScript (screen router, no framework dependency)

## Design System Highlights

- **Design tokens** defined in `:root` (`css/style.css`) — colors, radii, shadows — for consistent theming and easy re-skinning
- **Mobile-first phone-frame simulation** for realistic in-browser prototyping
- Dark, warm "diya-glow" palette (deep purple + gold + pink accents) evoking Indian spiritual aesthetics
- Fully client-side screen navigation (SPA-style) with zero dependencies

## Project Structure

```
Poojaghar-UI-UX/
├── index.html          # All app screens (single-page prototype)
├── css/
│   └── style.css        # Design tokens + component styles
├── js/
│   └── app.js            # Screen router + demo interactivity
└── README.md
```

## Running Locally

No build step required.

```bash
git clone https://github.com/sanskarmishra11/Poojaghar-UI-UX.git
cd Poojaghar-UI-UX
# Open index.html directly in a browser, or serve it:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Part of the Poojaghar Ecosystem

This is one of 6 modular subcomponents of the Poojaghar platform, each maintained as an individual project:

1. **Poojaghar-UI-UX** (this repo) — Frontend design system
2. Poojaghar-AI-RitualEngine — AI/NLP ritual guidance engine
3. Poojaghar-Security-Auth — Authentication & Panditji verification
4. Poojaghar-VideoCall-Booking — Real-time video booking system
5. Poojaghar-Mantra-AudioEngine — TTS & pronunciation scoring
6. Poojaghar-Analytics-BusinessDashboard — Business & revenue analytics

## Author

Sanskar Mishra
