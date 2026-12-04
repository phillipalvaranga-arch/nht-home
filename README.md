# My NHT Home

Installable web app for Phillip & Furna Alvaranga: plan buying a home in Jamaica with the National Housing Trust (NHT).
Live: https://phillipalvaranga-arch.github.io/nht-home/

Planning only. It never moves money and never asks for a TRN, NHT number, bank/card numbers, PINs or passwords.
All data stays in this browser's localStorage (key `nht-home-v1`); JSON backup/restore on the Settings page.

- `data.js` – NHT facts, rate bands, limits, checklists and every source (S1..S35) with dates
- `app.js` – screens and calculators (eligibility, loan, affordability, costs, savings, roadmap, documents, notes)
- Reads (never writes) Master Plan's `mp-state` localStorage key (same github.io origin) for JMMB savings, weekly goal, goals and debts.
- Research date: December 4, 2026. NHT rules change with each budget; confirm with NHT.
