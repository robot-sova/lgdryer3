export const repairs: Record<string, { name: string; intro: string; faqs: { q: string; a: string }[] }> = {
  'lg-dryer-heating-element-replacement': {
    name: 'Heating Element Replacement',
    intro: 'A faulty heating element is a common cause of an electric LG dryer not heating properly. Our certified technicians diagnose and replace heating elements with genuine LG parts, restoring your dryer to peak performance.',
    faqs: [
      { q: 'How do I know if my LG dryer heating element is bad?', a: 'Common signs include the dryer running but not producing heat, clothes taking multiple cycles to dry, or the dryer shutting off prematurely. Our technicians can test the element with a multimeter to confirm.' },
      { q: 'How long does a heating element replacement take?', a: 'Most heating element replacements are completed within 45–60 minutes. We carry common LG heating elements on our service trucks for same-day repair.' },
      { q: 'What does an LG dryer heating element replacement cost?', a: 'The cost typically ranges from $150–$300 including parts and labor. We provide an exact quote before starting any work.' },
    ],
  },
  'lg-dryer-thermal-fuse-replacement': {
    name: 'Thermal Fuse Replacement',
    intro: 'The thermal fuse (LG calls it the thermal cut-off) is a one-time safety device on the heater housing of an electric LG dryer. When it opens, the dryer runs but does not heat. We replace thermal fuses quickly and check for the root cause of overheating.',
    faqs: [
      { q: 'What causes a thermal fuse to blow in an LG dryer?', a: 'Restricted airflow from a clogged vent, a failed hi-limit thermostat, or a malfunctioning heating element can all cause the thermal fuse to blow.' },
      { q: 'Can I reset a thermal fuse?', a: 'No. Thermal fuses are one-time-use safety devices. Once blown, they must be replaced. We also diagnose why it blew to prevent recurrence.' },
      { q: 'How much does thermal fuse replacement cost?', a: 'Thermal fuse replacement typically costs $100–$200 including parts and labor. The part itself is inexpensive, but proper diagnosis is essential.' },
    ],
  },
  'lg-dryer-drum-roller-replacement': {
    name: 'Drum Roller Replacement',
    intro: 'Worn drum rollers cause thumping, squealing, or rumbling noises in your LG dryer. We replace drum rollers in sets to ensure balanced, quiet operation and extend the life of your dryer.',
    faqs: [
      { q: 'Why is my LG dryer making a thumping noise?', a: 'A thumping noise usually indicates worn drum support rollers. As the rubber coating wears down, the drum wobbles and creates rhythmic thumping sounds.' },
      { q: 'Should I replace all drum rollers at once?', a: 'Yes. We always replace drum rollers in complete sets. Replacing just one can lead to uneven wear and the noise returning shortly after repair.' },
      { q: 'How long do LG dryer drum rollers last?', a: 'There is no fixed interval: rollers wear with use, and heavy use or overloading shortens their life.' },
    ],
  },
  'lg-dryer-igniter-replacement': {
    name: 'Igniter Replacement',
    intro: 'If your LG gas dryer runs but does not heat, a faulty igniter is a likely culprit. The igniter glows to light the gas burner. We carry OEM igniters and can replace them the same day.',
    faqs: [
      { q: 'How do I know if my LG dryer igniter is bad?', a: 'If the dryer runs but produces no heat and the igniter never glows red, the igniter or the flame detector is the suspect. If the igniter glows and then goes out without a flame, LG\'s test procedure points to the gas valve or the gas supply instead.' },
      { q: 'Is a dryer igniter repair urgent?', a: 'While not dangerous, a failed igniter means your dryer cannot dry clothes. We recommend scheduling a repair promptly for convenience.' },
      { q: 'What does igniter replacement cost?', a: 'Igniter replacement typically costs $150–$250 including parts and labor for LG gas dryers.' },
    ],
  },
  'lg-dryer-motor-replacement': {
    name: 'Motor Replacement',
    intro: 'The drive motor powers the drum and blower in your LG dryer. A failing motor may hum without spinning, overheat, or stop working entirely. We install OEM replacement motors for long-lasting results.',
    faqs: [
      { q: 'What are signs of a bad dryer motor?', a: 'A humming sound without drum rotation, a burning smell, the dryer stopping mid-cycle, or the motor not starting at all are common signs of motor failure.' },
      { q: 'How long does motor replacement take?', a: 'Motor replacement typically takes 1–2 hours as it requires partial disassembly of the dryer. We complete most motor replacements in a single visit.' },
      { q: 'Is it worth replacing the motor on an LG dryer?', a: 'If your dryer is less than 10 years old, motor replacement is usually more cost-effective than buying a new dryer. We can help you evaluate the best option.' },
    ],
  },
  'lg-dryer-drum-bearing-replacement': {
    name: 'Drum Bearing Replacement',
    intro: 'A loud squealing or grinding noise from the drum of a full-size LG dryer usually comes from its support rollers: the drum rides on rollers at the front and the rear, not on a rear bearing and shaft. We find the worn parts and replace them to eliminate noise and prevent further damage.',
    faqs: [
      { q: 'What does a bad drum bearing sound like?', a: 'A bad drum bearing produces a high-pitched squealing, scraping, or grinding noise that gets louder with heavier loads. The noise usually comes from the rear of the dryer.' },
      { q: 'Can a bad bearing damage my LG dryer?', a: 'Yes. Continuing to run your dryer with a worn bearing can damage the drum and rear panel, leading to more expensive repairs.' },
      { q: 'How much does drum bearing replacement cost?', a: 'Drum bearing replacement typically costs $175–$300 including parts and labor for LG dryers.' },
    ],
  },
  'lg-dryer-belt-replacement': {
    name: 'Belt Replacement',
    intro: 'The drive belt wraps around the drum to spin it. When the belt breaks or comes off the motor pulley, the belt (idler) switch opens and the dryer will not run. We replace LG dryer belts quickly with the correct OEM part.',
    faqs: [
      { q: 'How do I know if my dryer belt is broken?', a: 'LG dryers have a belt switch on the idler: when the belt breaks or slips off the motor pulley, the drum, the fan and the heat all stop and the dryer will not run. A technician confirms it by checking the switch and the belt.' },
      { q: 'How long does belt replacement take?', a: 'Belt replacement is one of the faster dryer repairs, typically completed in 30–45 minutes.' },
      { q: 'How often do dryer belts need replacement?', a: 'There is no fixed interval: belts wear with use, and overloading the dryer can cause premature belt wear.' },
    ],
  },
  'lg-dryer-idler-pulley-replacement': {
    name: 'Idler Pulley Replacement',
    intro: 'The idler pulley maintains tension on the drive belt. A worn pulley causes squeaking or squealing noises and can eventually cause the belt to slip off. We replace idler pulleys for quiet, reliable operation.',
    faqs: [
      { q: 'What noise does a bad idler pulley make?', a: 'A worn idler pulley typically makes a high-pitched squeaking or squealing noise that is constant while the dryer is running.' },
      { q: 'Should I replace the belt with the idler pulley?', a: 'If the belt shows signs of wear or cracking, we recommend replacing both at the same time to save on labor costs and prevent future issues.' },
      { q: 'How much does idler pulley replacement cost?', a: 'Idler pulley replacement typically costs $100–$200 including parts and labor. Replacing both the pulley and belt together is only slightly more.' },
    ],
  },
  'lg-dryer-gas-valve-replacement': {
    name: 'Gas Valve Replacement',
    intro: 'Gas valve solenoids control gas flow to the burner in your LG gas dryer. Faulty valves can cause intermittent heating—your dryer may heat initially but then stop producing heat mid-cycle.',
    faqs: [
      { q: 'Why does my LG gas dryer heat then stop?', a: 'Failing gas valve coils are one possible cause: the igniter glows, but the valve does not open and the burner does not light. A technician checks the two valve coils, the igniter, the flame detector and the gas supply.' },
      { q: 'Can gas valve problems be dangerous?', a: 'LG dryers have safety mechanisms to prevent gas leaks. However, if you smell gas, turn off the dryer and call us immediately.' },
      { q: 'What does gas valve replacement cost?', a: 'Gas valve solenoid replacement typically costs $150–$275 including parts and labor for LG gas dryers.' },
    ],
  },
  'lg-dryer-drum-replacement': {
    name: 'Drum Replacement',
    intro: 'In rare cases of severe damage—cracks, dents, or worn coating—the entire drum may need replacement. We source genuine LG replacement drums and handle this major repair with precision.',
    faqs: [
      { q: 'When does a dryer drum need replacement?', a: 'Drum replacement is needed when there are cracks, deep gouges, large dents, or when the interior coating has worn through and is snagging clothes.' },
      { q: 'How long does drum replacement take?', a: 'Drum replacement is a major repair that typically takes 2–3 hours. We complete it in a single visit in most cases.' },
      { q: 'Is drum replacement worth the cost?', a: 'Drum replacement can be expensive ($300–$500+). For older dryers, we help you compare the cost against purchasing a new unit.' },
    ],
  },
};
