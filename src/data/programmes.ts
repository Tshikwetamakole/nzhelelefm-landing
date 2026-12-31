export const stationTimeZone = 'Africa/Johannesburg';

export const weekDays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type WeekDay = (typeof weekDays)[number];

export interface ScheduledProgramme {
  id: string;
  name: string;
  description: string;
  broadcastDays: WeekDay[];
  startTime: string;
  endTime: string;
  presenterNames: string[];
  category: string;
  imageUrl: string | null;
  genre: string;
  socialMediaLink?: string;
}

const unconfirmed = 'To be confirmed.';
const descriptionToBeConfirmed = 'Programme description to be confirmed.';

export const scheduledProgrammes: ScheduledProgramme[] = [
  {
    id: 'r523-morning-drive',
    name: 'R523 Morning Drive',
    description: 'A weekday morning programme featuring local information, birthday wishes, weather, headlines, sports, traffic and listener interaction.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '06:00',
    endTime: '09:00',
    presenterNames: ['Rhuu Tshikovha'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'finding-hope',
    name: 'Finding Hope',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '09:00',
    endTime: '12:00',
    presenterNames: ['Chief Leshiba'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'khavho-ya-mafhungo',
    name: 'Khavho ya Mafhungo',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '12:00',
    endTime: '14:30',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'kings-and-queens-afternoon-drive',
    name: 'Kings and Queens Afternoon Drive',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '15:00',
    endTime: '18:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'sports',
    name: 'Sports',
    description: 'Sporting news, discussion and coverage of local and broader sporting events.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '18:00',
    endTime: '19:00',
    presenterNames: ['Vho-Muraida'],
    category: 'Sports',
    imageUrl: null,
    genre: 'Sport',
  },
  {
    id: 'current-affairs',
    name: 'Current Affairs',
    description: 'Local, provincial and national news, interviews and public-interest discussions.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '19:00',
    endTime: '20:00',
    presenterNames: [],
    category: 'News and Current Affairs',
    imageUrl: null,
    genre: 'News',
  },
  {
    id: 'kha-ri-lime-na-vhubindudzi',
    name: 'Kha Ri Lime na Vhubindudzi',
    description: 'Programming focused on agriculture, entrepreneurship and economic development.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '20:00',
    endTime: '21:00',
    presenterNames: [],
    category: 'Community Affairs / Education & Information',
    imageUrl: null,
    genre: 'Development',
  },
  {
    id: 'career-compass',
    name: 'Career Compass',
    description: 'Youth and career guidance supporting learners, students and job seekers.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '21:00',
    endTime: '22:00',
    presenterNames: [],
    category: 'Youth Programming / Education & Information',
    imageUrl: null,
    genre: 'Education',
  },
  {
    id: 'ndilomuthathe',
    name: 'Ndilomuthathe',
    description: 'A programme about solving domestic, family and relationship issues.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '22:00',
    endTime: '00:00',
    presenterNames: [],
    category: 'Community Affairs',
    imageUrl: null,
    genre: 'Discussion',
  },
  {
    id: 'love-nest',
    name: 'Love Nest',
    description: 'A romantic music show.',
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '00:00',
    endTime: '03:00',
    presenterNames: [],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Romantic music',
  },
  {
    id: 'kha-ri-di-lugise',
    name: 'Kha Ri Di Lugise',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '03:00',
    endTime: '06:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'venrap-reloaded',
    name: 'Venrap Reloaded',
    description: 'A Tshivenda hip-hop and local urban music showcase.',
    broadcastDays: ['Saturday'],
    startTime: '03:00',
    endTime: '06:00',
    presenterNames: ['Urineevho Manwadu'],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Hip-hop',
  },
  {
    id: 'my-journey-my-future',
    name: 'My Journey My Future',
    description: 'Youth aspirations, skills development, education and career opportunities.',
    broadcastDays: ['Saturday'],
    startTime: '09:00',
    endTime: '12:00',
    presenterNames: ['Dee Kay'],
    category: 'Youth Programming',
    imageUrl: null,
    genre: 'Education',
  },
  {
    id: 'zwamulovha',
    name: 'Zwamulovha',
    description: 'Tshivenda heritage, history and traditional music programming.',
    broadcastDays: ['Saturday'],
    startTime: '12:00',
    endTime: '14:00',
    presenterNames: [],
    category: 'Culture and Heritage',
    imageUrl: null,
    genre: 'Traditional music',
  },
  {
    id: 'rhumba-beats',
    name: 'Rhumba Beats',
    description: 'Evening rhumba music and entertainment programming.',
    broadcastDays: ['Saturday'],
    startTime: '18:00',
    endTime: '22:00',
    presenterNames: ['Mnangagwa'],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Rhumba',
  },
  {
    id: 'reggae-sounds',
    name: 'Reggae Sounds',
    description: 'A reggae music and entertainment programme.',
    broadcastDays: ['Saturday'],
    startTime: '14:00',
    endTime: '16:00',
    presenterNames: ['A.J Tshisevhe'],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Reggae',
  },
  {
    id: 'murendeni',
    name: 'Murendeni',
    description: 'Sunday spiritual and inspirational programming.',
    broadcastDays: ['Sunday'],
    startTime: '06:00',
    endTime: '09:00',
    presenterNames: ['Mulalo Tshishonga'],
    category: 'Community Affairs / Spiritual',
    imageUrl: null,
    genre: 'Spiritual',
  },
  {
    id: 'train-of-love',
    name: 'Train of Love',
    description: 'Sunday romantic music programming.',
    broadcastDays: ['Sunday'],
    startTime: '09:00',
    endTime: '12:00',
    presenterNames: [],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Romantic music',
  },
  {
    id: 'triple-jazz',
    name: 'Triple Jazz',
    description: 'Sunday afternoon jazz music, with a sermon from Pastor Gladys Netshiongolwe.',
    broadcastDays: ['Sunday'],
    startTime: '12:00',
    endTime: '15:00',
    presenterNames: ['Mr Blues'],
    category: 'Music and Entertainment',
    imageUrl: null,
    genre: 'Jazz',
  },
  {
    id: 'o-ri-dededza',
    name: 'O Ri Dededza',
    description: 'Sunday spiritual and inspirational programming featuring messages with Pastor Rasivhetshele.',
    broadcastDays: ['Sunday'],
    startTime: '15:00',
    endTime: '18:00',
    presenterNames: [],
    category: 'Community Affairs / Spiritual',
    imageUrl: null,
    genre: 'Spiritual',
  },
  {
    id: 'nyandadza-luambo',
    name: 'Nyandadza Lyambo',
    description: 'Promotion of Tshivenda language, traditions, culture and heritage.',
    broadcastDays: ['Sunday'],
    startTime: '18:00',
    endTime: '22:00',
    presenterNames: ['Mukololo wa Tshiombo'],
    category: 'Culture and Heritage',
    imageUrl: null,
    genre: 'Tshivenda culture',
  },
  {
    id: 'the-cowboy-hour',
    name: 'The Cowboy Hour',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Sunday'],
    startTime: '22:00',
    endTime: '00:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
];

export function getProgrammesForDay(day: WeekDay): ScheduledProgramme[] {
  return scheduledProgrammes
    .filter((programme) => programme.broadcastDays.includes(day))
    .sort((first, second) => timeToMinutes(first.startTime) - timeToMinutes(second.startTime));
}

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function getProgrammeProgress(
  programme: ScheduledProgramme,
  now: Date,
): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: stationTimeZone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const today = values.weekday as WeekDay;
  if (!programme.broadcastDays.includes(today)) return 0;

  const currentMinutes = Number(values.hour) * 60 + Number(values.minute);
  const start = timeToMinutes(programme.startTime);
  const parsedEnd = timeToMinutes(programme.endTime);
  const end = parsedEnd === 0 ? 24 * 60 : parsedEnd;
  if (currentMinutes < start || currentMinutes >= end) return 0;

  return Math.round(((currentMinutes - start) / (end - start)) * 100);
}

export interface ScheduleStatus {
  current: ScheduledProgramme | null;
  upcoming: ScheduledProgramme | null;
  upcomingDay: WeekDay | null;
  upcomingIsToday: boolean;
}

export function getScheduleStatus(now: Date): ScheduleStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: stationTimeZone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const today = values.weekday as WeekDay;
  const todayIndex = weekDays.indexOf(today);
  const currentMinutes = Number(values.hour) * 60 + Number(values.minute);
  const todaysProgrammes = getProgrammesForDay(today);
  const current =
    todaysProgrammes.find((programme) => {
      const start = timeToMinutes(programme.startTime);
      const parsedEnd = timeToMinutes(programme.endTime);
      const end = parsedEnd === 0 ? 24 * 60 : parsedEnd;
      return currentMinutes >= start && currentMinutes < end;
    }) ?? null;

  for (let dayOffset = 0; dayOffset <= weekDays.length; dayOffset += 1) {
    const day = weekDays[(todayIndex + dayOffset) % weekDays.length];
    const upcoming = getProgrammesForDay(day).find(
      (programme) => dayOffset > 0 || timeToMinutes(programme.startTime) > currentMinutes,
    );

    if (upcoming) {
      return { current, upcoming, upcomingDay: day, upcomingIsToday: dayOffset === 0 };
    }
  }

  return { current, upcoming: null, upcomingDay: null, upcomingIsToday: false };
}
