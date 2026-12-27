export const prices: Record<string, { name: string; intro: string; faqs: { q: string; a: string }[] }> = {
  'lg-dryer-drum-bearing-replacement-cost': {
    name: 'Drum Bearing Replacement Cost',
    intro: 'LG dryer drum bearing replacement typically costs $175–$300 including parts and labor. The exact price depends on your dryer model and the extent of wear on surrounding components.',
    faqs: [
      { q: 'What is included in the drum bearing replacement cost?', a: 'Our price includes the OEM drum bearing, shaft seal, labor, and a 90-day warranty on parts and workmanship.' },
      { q: 'Why does drum bearing replacement cost vary?', a: 'Some LG models require more disassembly to access the bearing. If the shaft or rear panel is damaged from a worn bearing, additional parts may be needed.' },
      { q: 'Is there a diagnostic fee?', a: 'We charge a $69 diagnostic fee which is waived if you proceed with the repair.' },
    ],
  },
  'lg-dryer-belt-replacement-cost': {
    name: 'Belt Replacement Cost',
    intro: 'LG dryer belt replacement typically costs $120–$200 including parts and labor. Belt replacement is one of the most affordable dryer repairs.',
    faqs: [
      { q: 'How much does an LG dryer belt cost?', a: 'The belt itself costs $15–$35. The majority of the cost is labor, which takes 30–45 minutes for an experienced technician.' },
      { q: 'Should I replace the idler pulley with the belt?', a: 'If the pulley shows wear, replacing both saves on labor costs since the dryer is already disassembled. Combined cost is typically $175–$275.' },
      { q: 'Do you warranty belt replacements?', a: 'Yes, all our repairs come with a 90-day warranty on parts and labor.' },
    ],
  },
  'lg-dryer-drum-replacement-cost': {
    name: 'Drum Replacement Cost',
    intro: 'LG dryer drum replacement is a major repair costing $300–$550 including parts and labor. This is recommended only when the drum is cracked, severely dented, or has a worn interior coating.',
    faqs: [
      { q: 'When is drum replacement necessary?', a: 'Drum replacement is needed for cracks, deep gouges, large dents, or when the coating has worn through and is snagging or staining clothes.' },
      { q: 'Is drum replacement worth it?', a: 'For dryers under 8 years old, drum replacement is usually worthwhile. For older dryers, we help you compare against the cost of a new unit.' },
      { q: 'How long does drum replacement take?', a: 'Drum replacement typically takes 2–3 hours and is completed in a single visit.' },
    ],
  },
  'install-dryer-vent-cost': {
    name: 'Dryer Vent Installation Cost',
    intro: 'Professional dryer vent installation costs $150–$400 depending on the length of the run, materials used, and whether wall or roof penetration is required.',
    faqs: [
      { q: 'What type of vent material do you use?', a: 'We use rigid metal duct for the run, as the California Mechanical Code requires, and a listed metal transition duct between the dryer and the wall. We never use vinyl or thin foil duct.' },
      { q: 'How long should a dryer vent run be?', a: 'The California Mechanical Code\'s default limit is 14 feet including two 90-degree elbows, minus 2 feet for each extra elbow, unless the dryer maker\'s instructions allow more. LG\'s installation chart allows up to 65 feet of 4-inch rigid metal duct with no elbows, 47 feet with two and 28 feet with four. Shorter runs improve efficiency and safety.' },
      { q: 'Do I need a permit for dryer vent installation?', a: 'Permit rules differ from city to city, so check with your local building department before work that opens a wall or roof or runs new duct.' },
    ],
  },
  'lg-dryer-heating-element-replacement-cost': {
    name: 'Heating Element Replacement Cost',
    intro: 'LG dryer heating element replacement typically costs $150–$300 including parts and labor. The heating element is a commonly replaced part in electric LG dryers.',
    faqs: [
      { q: 'How much does an LG dryer heating element cost?', a: 'The part costs $40–$80 depending on the model. Labor adds $100–$200 for professional installation and testing.' },
      { q: 'Can I replace the heating element myself?', a: 'While technically possible, we recommend professional installation to ensure proper electrical connections and to test for underlying issues that may have caused the failure.' },
      { q: 'How long does a new heating element last?', a: 'There is no published service life; a heating element lasts longest when the vent is kept clear.' },
    ],
  },
  'lg-dryer-thermal-fuse-replacement-cost': {
    name: 'Thermal Fuse Replacement Cost',
    intro: 'LG dryer thermal fuse replacement typically costs $100–$200 including parts, labor, and diagnosis of the root cause of the fuse blowing.',
    faqs: [
      { q: 'Why is thermal fuse replacement more than just the part cost?', a: 'The fuse itself is inexpensive ($10–$25), but proper diagnosis of why it blew is critical. Without fixing the root cause, the new fuse will blow again.' },
      { q: 'What usually causes a thermal fuse to blow?', a: 'A clogged dryer vent is the most common cause. A failed hi-limit thermostat or a heater circuit that does not switch off can also cause it.' },
      { q: 'Do you clean the vent as part of thermal fuse replacement?', a: 'We inspect the vent as part of the diagnosis. If the vent is clogged, we recommend professional vent cleaning (available at an additional cost) to prevent recurrence.' },
    ],
  },
  'lg-dryer-gas-valve-replacement-cost': {
    name: 'Gas Valve Replacement Cost',
    intro: 'LG dryer gas valve solenoid replacement typically costs $150–$275 including parts and labor. It is one of the fixes for a gas dryer that does not heat.',
    faqs: [
      { q: 'How many gas valve solenoids are there?', a: 'The LG gas valve has two coils, valve 1 and valve 2. We replace them together to prevent repeat failures.' },
      { q: 'Why does my gas dryer heat then stop?', a: 'A weak gas valve coil is one possible cause: the igniter glows, but the valve does not open and the burner does not relight. The igniter, the flame detector and the gas supply are checked too.' },
      { q: 'Is gas valve replacement safe?', a: 'Yes, when performed by a qualified technician. We test for gas leaks after every gas valve repair and ensure proper operation.' },
    ],
  },
  'lg-dryer-igniter-replacement-cost': {
    name: 'Igniter Replacement Cost',
    intro: 'LG dryer igniter replacement typically costs $150–$250 including parts and labor. The igniter is a common failure point in gas dryers.',
    faqs: [
      { q: 'How much does an LG dryer igniter cost?', a: 'The igniter part costs $30–$60. Professional installation and testing adds the remaining cost.' },
      { q: 'How long does igniter replacement take?', a: 'Igniter replacement typically takes 30–60 minutes. We carry common LG igniters on our service trucks.' },
      { q: 'How do I know if the igniter is the problem?', a: 'If the igniter never glows red, the igniter or the flame detector is the suspect. If it glows and then goes out without a flame, LG\'s test procedure points to the gas valve or the gas supply instead.' },
    ],
  },
  'lg-dryer-motor-replacement-cost': {
    name: 'Motor Replacement Cost',
    intro: 'LG dryer motor replacement typically costs $250–$450 including parts and labor. While one of the more expensive repairs, it is usually more cost-effective than replacing the dryer.',
    faqs: [
      { q: 'How much does an LG dryer motor cost?', a: 'The motor part costs $80–$180 depending on the model. Labor for motor replacement takes 1–2 hours.' },
      { q: 'What causes a dryer motor to fail?', a: 'Age, overheating from clogged vents, and normal wear are the main causes. Overloading the dryer can also stress the motor.' },
      { q: 'Should I repair or replace my dryer if the motor fails?', a: 'If the dryer is under 10 years old, motor replacement is usually worthwhile. We provide honest advice based on your specific situation.' },
    ],
  },
  'lg-dryer-idler-pulley-replacement-cost': {
    name: 'Idler Pulley Replacement Cost',
    intro: 'LG dryer idler pulley replacement typically costs $100–$200 including parts and labor. Combining it with a belt replacement saves on labor.',
    faqs: [
      { q: 'How much does an idler pulley cost?', a: 'The pulley part costs $15–$40. Labor is the primary cost component.' },
      { q: 'Can I replace just the pulley wheel?', a: 'We replace the complete idler pulley assembly including the bracket and spring for reliable, long-lasting results.' },
      { q: 'How do I know if my idler pulley is bad?', a: 'A squeaking or squealing noise while the dryer runs is the classic symptom. The noise may go away briefly if you push the drum by hand.' },
    ],
  },
  'lg-dryer-maintenance-cost': {
    name: 'LG Dryer Maintenance Cost',
    intro: 'Professional LG dryer maintenance costs $89–$149 and includes cleaning, inspection, lubrication, and performance testing to extend the life of your dryer.',
    faqs: [
      { q: 'What does dryer maintenance include?', a: 'Our maintenance service includes lint system cleaning, drum and roller inspection, belt and pulley check, electrical connection inspection, and a full performance test.' },
      { q: 'How often should I service my LG dryer?', a: 'We recommend annual professional maintenance. Combined with regular lint filter cleaning after each load, this keeps your dryer running safely and efficiently.' },
      { q: 'Does maintenance prevent breakdowns?', a: 'Regular maintenance catches wear issues early and prevents many common failures. It also improves energy efficiency and reduces fire risk from lint buildup.' },
    ],
  },
  'lg-dryer-vent-cleaning': {
    name: 'LG Dryer Vent Cleaning',
    intro: 'Professional dryer vent cleaning costs $99–$189 depending on vent length and accessibility. This essential service improves drying performance and reduces fire risk.',
    faqs: [
      { q: 'How often should dryer vents be cleaned?', a: 'At least once per year. Homes with long vent runs, lots of laundry, or pets may need cleaning every 6 months.' },
      { q: 'What are signs my dryer vent needs cleaning?', a: 'Longer drying times, the dryer getting very hot, excess lint around the dryer, and the LG Flow Sense indicator lighting up are all signs of a clogged vent.' },
      { q: 'How do you clean the vent?', a: 'We use professional rotary brush systems and high-powered vacuums to thoroughly clean the entire vent run from dryer to exterior vent cap.' },
    ],
  },
  'lg-dryer-reverse-door-cost': {
    name: 'LG Dryer Reverse Door Cost',
    intro: 'LG dryer door reversal costs $89–$149 including labor. Most LG dryer doors can be reversed to open from the opposite side for better laundry room layout.',
    faqs: [
      { q: 'Can all LG dryer doors be reversed?', a: 'Most LG dryer models support door reversal. Some newer models with specific door designs may not. We can confirm compatibility for your model.' },
      { q: 'How long does door reversal take?', a: 'Door reversal typically takes 30–45 minutes. It involves moving the door hinge and the latch to the opposite side.' },
      { q: 'Will reversing the door void my warranty?', a: 'No. LG designs most dryers to support door reversal. It is a standard service that does not affect the warranty.' },
    ],
  },
  'lg-dryer-door-lock-replacement-cost': {
    name: 'LG Dryer Door Lock Replacement Cost',
    intro: 'LG dryer door lock and latch replacement typically costs $80–$175 including parts and labor. A faulty door lock prevents the dryer from starting.',
    faqs: [
      { q: 'Why won\'t my dryer door latch?', a: 'Common causes include a broken door catch, worn strike, damaged latch assembly, or a warped door. We diagnose the exact issue before replacing parts.' },
      { q: 'Can I use my dryer with a broken door latch?', a: 'No. The door switch prevents the dryer from running if the door is not fully closed and latched. This is a safety feature and should not be bypassed.' },
      { q: 'How long does door lock replacement take?', a: 'Door latch and lock replacement typically takes 20–30 minutes.' },
    ],
  },
  'dryer-and-washer-installation': {
    name: 'Dryer & Washer Installation',
    intro: 'Professional dryer and washer installation costs $149–$299 per unit. We handle electrical/gas connections, venting, leveling, and testing.',
    faqs: [
      { q: 'What does installation include?', a: 'Installation includes uncrating, positioning, connecting to power (electric) or gas line, connecting the vent, leveling, and running a test cycle.' },
      { q: 'Do you remove the old appliances?', a: 'Yes, we offer old appliance removal and disposal for an additional fee. We ensure proper disconnection of gas and electrical.' },
      { q: 'Do I need any special hookups for installation?', a: 'Electric dryers need a 240V outlet. Gas dryers need a gas line and 120V outlet. We can advise on any modifications needed during a pre-installation assessment.' },
    ],
  },
  'dryer-cleaning-service-cost': {
    name: 'Dryer Cleaning Service Cost',
    intro: 'Professional LG dryer cleaning costs $99–$169 and includes a thorough interior cleaning, lint removal from all internal areas, and inspection of key components.',
    faqs: [
      { q: 'What does a dryer cleaning service include?', a: 'We disassemble key panels, clean lint from the blower housing, drum area, lint chute, and moisture sensors. We also clean the exterior and inspect components for wear.' },
      { q: 'How often should I have my dryer cleaned?', a: 'We recommend professional interior cleaning every 1–2 years, depending on usage. This complements regular lint filter cleaning after each load.' },
      { q: 'Can dryer cleaning improve performance?', a: 'Yes. Removing internal lint buildup improves airflow, reduces drying times, lowers energy consumption, and reduces fire risk.' },
    ],
  },
};
