# Project memory

## Product intent & audience

- Interactive luxury real estate presentation for "ONE SILVER AVENUE", used by a salesperson on a laptop/large screen to pitch prospective homebuyers.
- Nine core features showcased: 3.3 m floor-to-floor height, Deck Living, MIVAN Technology, Bigger Carpet Areas, Tallest Building in Bhiwandi, European-themed Architecture, Grand Entrance Lobbies with Porches, Stilt+4 Clubhouse with Swimming Pool, Upcoming Metro Station.
- Must be fully functional (hover switching, click selection, gallery navigation, full-screen mode), not a static mockup.

## Brand personality & voice

- Luxury real estate brand: elegant, warm, cinematic, minimal — deliberately avoids conventional website/dashboard feel.

## Visual design & UX direction

- Palette: warm gold, ivory, charcoal.
- Typography: Cormorant Garamond (serif headlines) + Jost (body).
- Structure: three views — overview (nine feature photo cards), feature detail (full-bleed landscape photo, title + one-line description, gallery arrows/dots), presentation mode (edge-to-edge cinematic, auto-fading controls).
- Interactions: hover switches main photo + highlights feature; click locks selection; smooth cross-fade transitions; keyboard arrows (photos + features) and Escape to exit; touch-friendly.
- Placeholder photography used per feature (stock images matching subject: ceilings, pools, lobbies, towers); kept in one organized, easily replaceable location.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react, `@/` path alias (per `.bolt/prompt`; no extra UI/icon packages added).
- Single centralized image registry so real project photos can be swapped by replacing URLs only.
- Controls fade out in presentation mode until mouse movement for a cinematic feel.

## Open questions & assumptions

- Placeholder photos must be replaced with actual ONE SILVER AVENUE project photography when provided.
- Each feature assumed to need 3–5 gallery images; placeholder counts approximate that.
- Desktop/large-screen is primary target; responsive behavior exists but is secondary.