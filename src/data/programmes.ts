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
    description: descriptionToBeConfirmed,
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
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '18:00',
    endTime: '19:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'current-affairs',
    name: 'Current Affairs',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '19:00',
    endTime: '20:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'kha-ri-lime-na-vhubindudzi',
    name: 'Kha Ri Lime na Vhubindudzi',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '20:00',
    endTime: '21:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'career-compass',
    name: 'Career Compass',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    startTime: '21:00',
    endTime: '22:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'venrap-reloaded',
    name: 'Venrap Reloaded',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Saturday'],
    startTime: '03:00',
    endTime: '06:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'my-journey-my-future',
    name: 'My Journey My Future',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Saturday'],
    startTime: '09:00',
    endTime: '12:00',
    presenterNames: ['Dee Kay'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'zwamulovha',
    name: 'Zwamulovha',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Saturday'],
    startTime: '12:00',
    endTime: '14:00',
    presenterNames: [],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'rhumba-beats',
    name: 'Rhumba Beats',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Saturday'],
    startTime: '18:00',
    endTime: '22:00',
    presenterNames: ['Mnangagwa'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'reggae-sounds',
    name: 'Reggae Sounds',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Saturday'],
    startTime: '14:00',
    endTime: '16:00',
    presenterNames: ['A.J Tshisevhe'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'murendeni',
    name: 'Murendeni',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Sunday'],
    startTime: '06:00',
    endTime: '09:00',
    presenterNames: ['Khadziya Ramalisa'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'triple-jazz',
    name: 'Triple Jazz',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Sunday'],
    startTime: '13:00',
    endTime: '15:00',
    presenterNames: ['Mr Blues'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'o-ri-dededza',
    name: 'O Ri Dededza',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Sunday'],
    startTime: '15:00',
    endTime: '18:00',
    presenterNames: ['Lally Tshishonga'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
  },
  {
    id: 'nyandadza-luambo',
    name: 'Nyandadza Lyambo',
    description: descriptionToBeConfirmed,
    broadcastDays: ['Sunday'],
    startTime: '18:00',
    endTime: '22:00',
    presenterNames: ['Mathoho (Mukololo wa Tshiombo)'],
    category: unconfirmed,
    imageUrl: null,
    genre: unconfirmed,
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
