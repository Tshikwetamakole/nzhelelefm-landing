import type { Presenter } from '../types/content';

const biographyToBeConfirmed = 'Biography to be confirmed.';

export const presenters: Presenter[] = [
  {
    id: 'rudzani-tshikovha',
    radioName: 'Rhuu Tshikovha',
    fullName: 'Rudzani Tshikovha',
    biography: `Rhuu Tshikovha hosts the R523 Morning Drive on Nzhelele FM 103.0, weekdays 06:00–09:00. Every morning she opens the day with birthday wishes, weather, headlines, sports and traffic, and her signature "Vha khou vusa nnyi?" segment — where listeners name the village they're waking up in, then wake five more people — has turned a breakfast show into a neighbourhood roll call.

Born Rudzani Cheron Mudzielwana in Tshixwadza in the Dzimauli area, she sang in Sunday school and later joined Extreme Worship, serving as a worship leader at Lighthouse Covenant and Light of the Nations Church. Discovered by Dan "Splash" Tshanda, she released her debut album Madzanga in 2016 and won Best Gospel Album at the Afri-Dzonga Music Awards. Singles include Vhuthihi and Let Us Rejoice.

Off air she is a songwriter, perfumer, beader and managing director of Che Events Management and Che Couture — and the neighbour who knows everyone's name.`,
    programme: 'R523 Morning Drive',
    musicInterests: ['Worship and praise'],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Rudzani Tshikovha.jpg`,
    socialMediaLinks: [{ platform: 'Facebook', url: 'https://www.facebook.com/rhuu.tshikovha' }],
  },
  {
    id: 'peter-mnangagwa',
    radioName: 'Mnangagwa',
    fullName: 'Peter Tofana',
    biography: 'Rhumba Beats host, Maths and Science teacher and Afterschool tutor.',
    programme: 'Rhumba Beats',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Peter Mnangagwa.jpeg`,
    socialMediaLinks: [],
  },
  {
    id: 'dakalo-carol-manenzhe',
    radioName: 'Dee Kay',
    fullName: 'Dakalo Carol Manenzhe',
    biography: 'Journalist, newsreader and editor at Nzhelele FM. Selected in 2025 for the JournalismAI Academy, a Google News Initiative programme, as one of four South African media leaders from 194 applicants across 36 countries. Hosts My Journey My Future.',
    programme: 'My Journey My Future',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Dakalo.jpg`,
    socialMediaLinks: [],
  },
  {
    id: 'mulalo-tshishonga',
    radioName: 'Lally Tshishonga',
    fullName: 'Mulalo Tshishonga',
    biography: 'Host of O Ri Dededza.',
    programme: 'O Ri Dededza',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Mulalo Tshishonga.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Mulalo Tshishonga on O Ri Dededza.',
    socialMediaLinks: [],
  },
  {
    id: 'itani-nesthivhulana',
    radioName: 'The African Teacher Muraida',
    fullName: 'Itani Nesthivhulana',
    biography: `Itani Nesthivhulana, known to listeners and players alike as "Coach Muraida," is Nzhelele FM's sports talk host and one of the Vhembe region's most recognisable football men.

Born and raised around Tshithuthuni and Siloam, he built Muraida FC from the ground up, running it out of Sendedza village in the Safa Vhembe regional league before it grew into Muraida Youth Sports Development — a structure built around giving young players somewhere to go, and a squad to belong to. In July 2022 he was elected general secretary of the Makhado Local Football Association, then removed three months later in a residency dispute that split the region; he fought it on the principle that objections should be raised at congress, not months after the vote.

That is the temperament he brings to air: a coach's eye for the game, an administrator's grasp of its politics, and no appetite for the polite version.`,
    programme: 'Sports Talk',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Itani Nesthivhulana.png`,
    imageAlt: 'Portrait of Itani Nesthivhulana, known as The African Teacher Muraida.',
    socialMediaLinks: [],
  },
  {
    id: 'avharivhudzi-tshisevhe',
    radioName: 'A.J Tshisevhe',
    fullName: 'A. Joseph Tshisevhe',
    biography: `A.J. Tshisevhe — Avharivhudzi Tshisevhe — hosts Reggae Sounds on Nzhelele FM and leads Cornerstone, the Vhembe band that put Tshivenda reggae on the national map. Nearly two decades in, he is still its engine and its loudest, most stubborn voice.

He founded Cornerstone in 2008 and gave its sound a name of its own: stone music, a run between reggae, soul and pop. Their 2012 third album Tshanduko/Changes and 2016 follow-up Revelations built a following across the country, and "Thusani" — a song about unemployed parents scraping for their children — still gets steady airplay on national and community radio.

Cornerstone split in 2023 over the money problem every Tshivenda musician knows, then came back: a reunion in 2024, a fifth album and a comeback tour in 2025. He is also a director of the Ngoma Lungundu Arts Festival.

"We want to touch lives," he says simply. "Our music should heal, inspire and connect people."`,
    musicInterests: ['Reggae', 'Tshivenda romance'],
    programme: 'Reggae Sounds',
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Tshisevhe.jpg`,
    socialMediaLinks: [],
  },
  {
    id: 'jerry-mukwevho',
    radioName: 'Liguluvhe',
    fullName: 'Jerry Mukwevho',
    biography: 'Radio Sports Show host and producer. Hosts Sports Talk.',
    programme: 'Sports Talk',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Liguluvhe.jpeg`,
    socialMediaLinks: [],
  },
  {
    id: 'foster-mulaudzi',
    radioName: 'Blackman Foster',
    fullName: 'Foster mulaudzi',
    biography: 'Radio Host and Master of Ceremonies',
    programme: 'Zwamulovha',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Foster Blackman Mulaudzi.jpeg`,
    socialMediaLinks: [],
  },
  {
    id: 'urineevho-manwadu',
    radioName: 'Urineevho Manwadu',
    fullName: 'Urineevho Manwadu',
    biography: 'Sports commentator and Radio Newsreader and journalist.',
    programme: 'Khavho ya Mafhungo',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Urineevho Manwadu.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Manwadu Urineevho on Khavho ya Mafhungo.',
    socialMediaLinks: [],
  },
  {
    id: 'makungo-ramashotha',
    radioName: 'Maks',
    fullName: 'Makungo Ramashotha',
    biography: 'Sports commentator and Radio Sports host.',
    programme: 'R523 Morning Drive',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Maks.jpg`,
    socialMediaLinks: [],
  },
  {
    id: 'joseph-sinyosi',
    radioName: 'Mr Blues',
    fullName: 'Joseph Sinyosi',
    biography: 'Jazz maestro and Radio Host. Hosts Jazz Sounds.',
    programme: 'Triple Jazz',
    musicInterests: ['Jazz', 'Soul', 'R&B'],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Joseph Sinyosi.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Joseph Sinyosi, also known as Mr Blues, on Triple Jazz.',
    socialMediaLinks: [],
  },
  {
    id: 'mathoho',
    radioName: 'Mathoho (Mukololo wa Tshiombo)',
    fullName: 'Mathoho (Mukololo wa Tshiombo)',
    biography: biographyToBeConfirmed,
    programme: 'Nyandadza Lyambo',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Mathoho.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Mathoho (Mukololo wa Tshiombo) on Nyandadza Lyambo.',
    socialMediaLinks: [],
  },
  {
    id: 'mpho-ramalisa',
    radioName: 'Khadziya Ramalisa',
    fullName: 'Mpho Ramalisa',
    biography: biographyToBeConfirmed,
    programme: 'Murendeni',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Mpho Ramalisa.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Khadziya Ramalisa on Murendeni.',
    socialMediaLinks: [],
  },
  {
    id: 'tshifuralo-leshiba',
    radioName: 'Chief Leshiba',
    fullName: 'Tshifuralo Leshiba',
    biography: biographyToBeConfirmed,
    programme: 'Finding Hope',
    musicInterests: [],
    imageUrl: `${import.meta.env.BASE_URL}images/presenters/Tshifuralo Leshiba.jpg`,
    imageAlt: 'Nzhelele FM promotional artwork featuring Chief Leshiba on Finding Hope.',
    socialMediaLinks: [],
  },
];
