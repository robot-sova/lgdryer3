// LG gas dryer no-heat / igniter jobs, shared by /repairs/lg-dryer-igniter-replacement/ and
// /price-list/lg-dryer-igniter-replacement-cost/ (2026-12-24). Source: HCP archive invoices and
// Fixar job cards. `paid` = what the customer paid for the visit; no price in the record — no price.
export const IGNITER_JOBS = [
  { when: 'July 2026', city: 'La Habra', unit: 'LG gas dryer', found: 'No heat during the cycle. The igniter was not working, so the burner never lit. Igniter replaced, heat confirmed with a thermometer.' },
  { when: 'April 2026', city: 'Long Beach', unit: 'LG gas dryer', found: 'Not heating, ignition problem. Parts ordered.', paid: 550 },
  { when: 'April 2026', city: 'El Monte', unit: 'LG gas dryer', found: 'Not heating. Heavy lint packed around the igniter and burner. Cleaned and serviced; heat came back without new parts.' },
  { when: 'February 2026', city: 'Monrovia', unit: 'LG gas dryer', found: 'Not heating. Igniter replaced.', paid: 290 },
  { when: 'September 2025', city: 'Whittier', unit: 'LG dryer', found: 'The customer had already bought an igniter, sure that was the fault. It was not the igniter.', paid: 189 },
];

export const IGNITER_PHOTOS = [
  { src: '/images/real-jobs/lg-gas-dryer-lint-at-igniter-el-monte.webp', w: 1200, h: 900,
    cap: 'El Monte, April 2026: lint packed around the igniter and burner. Cleaning it out brought the heat back.' },
  { src: '/images/real-jobs/lg-gas-dryer-burner-igniter-la-habra.webp', w: 900, h: 1200,
    cap: 'La Habra, July 2026: LG gas dryer opened up, burner assembly at the lower right.' },
  { src: '/images/real-jobs/lg-gas-dryer-heat-test-la-habra.webp', w: 900, h: 1200,
    cap: 'La Habra: after the new igniter, an infrared thermometer reads 233°F inside the drum.' },
];
