// Standalone service pages added from Search Console gaps (26 Nov 2026):
// upholstery, water damage and general house cleaning. Rendered by
// src/pages/ServicePage.jsx. Copy approved by the owner. Never add drying
// times, prices or after-hours call-outs unless Dario confirms them. Insurance work: owner
// confirmed no (26 Nov 2026), so never mention it.
import couchBefore from './assets/photos/couch-before.webp'
import couchAfter from './assets/photos/couch-after.webp'
import van from './assets/photos/van.webp'
import generalCleaning from './assets/photos/residential-general-cleaning.webp'
import ovenBefore from './assets/photos/oven-before.webp'
import ovenAfter from './assets/photos/oven-after.webp'

export const AREAS = [
  'Belconnen',
  'Gungahlin',
  'Inner North',
  'Inner South',
  'Woden Valley',
  'Weston Creek',
  'Molonglo Valley',
  'Tuggeranong',
  'Queanbeyan',
]

export const UPHOLSTERY = {
  path: '/upholstery-cleaning-canberra',
  team: 'dario',
  serviceType: 'Upholstery cleaning',
  name: 'Upholstery Cleaning Canberra',
  title: "Couch & Upholstery Cleaning Canberra | Lounges & Mattresses | Dario's",
  description:
    'Couch, lounge, chair, mattress and leather steam cleaning across Canberra and Queanbeyan since 1993. Based in Evatt. Call Dario on 0417 476 017.',
  eyebrow: 'Upholstery cleaning',
  h1: 'Couch and upholstery cleaning in Canberra',
  lede: 'Dario steam cleans couches, lounges, armchairs, dining chairs, mattresses and leather to lift marks, spills and odour.',
  heroImage: couchAfter,
  heroAlt: 'Upholstered sofa after professional upholstery cleaning',
  coversTitle: 'Lounges, chairs, mattresses and leather.',
  covers: [
    { title: 'Lounges and sofas', line: 'Fabric lounges, modular sofas and sofa beds, cleaned to lift marks, spills and the grime that builds up where people sit.' },
    { title: 'Recliners and armchairs', line: 'The arms, headrests and seats, where marks and wear show first.' },
    { title: 'Dining chairs', line: 'Fabric seats and backs, cleaned one at a time.' },
    { title: 'Ottomans', line: 'Fabric ottomans and footstools.' },
    { title: 'Mattresses', line: 'Cleaned to lift marks and freshen the surface.' },
    { title: 'Leather', line: 'Leather lounges and chairs cleaned, with a different method from fabric.' },
  ],
  slider: {
    label: 'Lounge upholstery',
    before: couchBefore,
    after: couchAfter,
    beforeAlt: 'Marked upholstered sofa before professional upholstery cleaning',
    afterAlt: 'Upholstered sofa after professional upholstery cleaning',
  },
  stepsTitle: 'How it works',
  steps: [
    { head: 'Call or send the form', body: 'Tell Dario what needs doing, how many pieces there are and what the problem is.' },
    { head: 'Get a quote', body: 'Every job is quoted on the number and size of the pieces and their condition, so you know the price before any work starts.' },
    { head: 'The clean', body: 'Dario checks the fabric, treats marks first and then steam cleans each piece.' },
    { head: 'Drying', body: 'Drying time depends on the fabric and the room. Dario will tell you what to expect for your job.' },
  ],
  areasTitle: 'Upholstery cleaning across Canberra and Queanbeyan.',
  areasLine: 'Dario is based in Evatt, so couch and lounge cleaning in Evatt and the rest of Belconnen is close to home. He works right across Canberra and surrounds too, including:',
  faqTitle: 'Upholstery cleaning questions, answered.',
  faqs: [
    { q: 'Can you clean leather lounges?', a: 'Yes. Leather gets a different clean from fabric, and Dario will check it before he starts.' },
    { q: 'Can you clean a mattress?', a: 'Yes. Dario cleans mattresses to lift marks and freshen the surface.' },
    { q: 'Can you do the lounge and the carpet on the same visit?', a: "Yes. Tell Dario everything you need done when you call and he'll quote it as one job." },
    { q: 'How much does it cost?', a: 'It depends on the number of pieces, their size and condition. Call Dario on 0417 476 017 or send the form for a quote.' },
  ],
  cta: "Not sure if your lounge or chair can be cleaned? Call Dario on 0417 476 017 and he'll talk you through it.",
}

export const WATER = {
  path: '/water-damage-canberra',
  team: 'dario',
  serviceType: 'Water damage restoration',
  name: 'Water Damage & Carpet Drying Canberra',
  title: "Water Damage & Carpet Drying Canberra | Dario's Cleaning",
  description:
    'Water extraction and carpet drying for flooded carpets, burst pipes and water-affected floors across Canberra and Queanbeyan. Call Dario on 0417 476 017.',
  eyebrow: 'Water damage',
  h1: 'Water damage and carpet drying in Canberra',
  lede: 'A burst pipe, a leaking appliance or a flooded room can soak carpet and underlay in minutes. Dario pulls the water out and starts drying the carpet as soon as he can get to you, before mould has a chance to set in.',
  heroImage: van,
  heroAlt: "Dario's cleaning van loaded with equipment for a job",
  coversTitle: 'Getting the water out and the carpet dry.',
  covers: [
    { title: 'Water extraction', line: 'Standing water and soaked carpet extracted to get as much water out as possible.' },
    { title: 'Carpet drying', line: "Drying set up for the carpet and the room, so the carpet isn't left wet." },
    { title: 'Flooded carpets and burst pipes', line: 'Rooms affected by storms, leaks, burst pipes or overflowing baths and laundries.' },
    { title: 'Water-affected floors', line: 'Tiles and timber floors cleaned up after water damage.' },
  ],
  stepsTitle: 'What to do first',
  steps: [
    { head: 'Stop the water if you can', body: 'Turn off the tap or the water at the mains.' },
    { head: 'Call Dario on 0417 476 017', body: 'Tell him what happened, which rooms are wet and roughly how long ago it happened.' },
    { head: 'Move what you can', body: "Lift furniture, rugs and anything else off the wet carpet if it's safe to do so." },
  ],
  areasTitle: 'Water damage cleanup across Canberra and Queanbeyan.',
  areasLine: 'Dario is based in Evatt and works right across Canberra and surrounds, including:',
  faqTitle: 'Water damage questions, answered.',
  faqs: [
    { q: 'How quickly can you get here?', a: "Dario will get to you as soon as he can. Call him and he'll tell you when." },
    { q: 'How long will the carpet take to dry?', a: "It depends on how wet it is, the carpet, the weather and how much air the room gets. Dario will tell you what to expect once he's seen it." },
    { q: 'Can the carpet be saved?', a: "Often, if the water is dealt with quickly. Dario will tell you honestly once he's looked at it." },
  ],
  cta: "Not sure if it's bad enough to need help? Call Dario on 0417 476 017 and he'll tell you.",
}

export const HOUSE = {
  path: '/house-cleaning-canberra',
  team: 'melissa',
  serviceType: 'House cleaning',
  name: 'House Cleaning Canberra',
  title: "House Cleaning Canberra | Regular & End-of-Lease Cleans | Dario's Cleaning",
  description:
    'Regular, one-off and end-of-lease house cleaning across Canberra and Queanbeyan, run by Melissa and her team. Call Melissa on 0410 579 725.',
  eyebrow: 'House cleaning',
  h1: 'House cleaning in Canberra',
  lede: "Melissa and her team handle the regular cleaning side of Dario's Cleaning. That means kitchens, bathrooms, ovens and the rest of the house, on a regular schedule, as a one-off or for the end of a lease.",
  heroImage: generalCleaning,
  heroAlt: 'Clean residential kitchen and timber floor after a general house clean',
  coversTitle: "What's included.",
  covers: [
    { title: 'Kitchens', line: 'Benches, cupboards, splashbacks and appliances wiped down and cleaned.' },
    { title: 'Bathrooms', line: 'Showers, baths, toilets, basins and mirrors.' },
    { title: 'Oven cleaning', line: 'Ovens cleaned inside and out.' },
    { title: 'General household surfaces', line: 'Dusting, floors and the rest of the house.' },
    { title: 'Regular or one-off cleans', line: 'A set schedule that suits you, or a single clean when you need one.' },
    { title: 'End-of-lease cleans', line: 'A full clean of the house before you hand back the keys.' },
  ],
  slider: {
    label: 'Oven clean',
    before: ovenBefore,
    after: ovenAfter,
    beforeAlt: 'Dirty oven interior before cleaning',
    afterAlt: 'Oven interior after cleaning',
  },
  split: {
    title: 'Melissa or Dario?',
    body: "Melissa looks after general house cleaning. Dario does the specialist work: carpet and upholstery, pressure cleaning, windows, tile and grout, and water damage. If you need both, tell either of them and they'll sort it out between them.",
  },
  areasTitle: 'House cleaning across Canberra and Queanbeyan.',
  areasLine: 'Melissa covers the same areas as Dario, right across Canberra and surrounds, including:',
  faqTitle: 'House cleaning questions, answered.',
  faqs: [
    { q: 'Do you do regular cleans?', a: 'Yes. Melissa and her team can clean on a regular schedule or just once.' },
    { q: 'Do you do end-of-lease cleans?', a: 'Yes. Melissa and her team do end-of-lease house cleans, and Dario can do the carpets at the same time.' },
    { q: 'Do you clean ovens?', a: 'Yes. Oven cleaning is part of the general clean.' },
    { q: 'Can I book a carpet clean at the same time?', a: 'Yes. Mention it to Melissa and Dario will look after the carpet.' },
  ],
  cta: "Not sure what you need? Call Melissa on 0410 579 725 and she'll talk you through it.",
}

export const SERVICE_PAGES = [UPHOLSTERY, WATER, HOUSE]
