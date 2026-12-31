import { presenters } from './presenters';
import { station } from './station';
import { scheduledProgrammes } from './programmes';

export interface SitePage {
  path: string;
  title: string;
  description: string;
  kind:
    | 'home'
    | 'listen'
    | 'about'
    | 'schedule'
    | 'presenters'
    | 'presenter'
    | 'programmes'
    | 'programme'
    | 'community'
    | 'events'
    | 'advertise'
    | 'contact'
    | 'not-found';
  id?: string;
}

const pages: SitePage[] = [
  {
    path: '/',
    title: station.name,
    description:
      'Listen to Nzhelele FM 103.0 Community Radio, explore station information, programmes, presenters and community updates.',
    kind: 'home',
  },
  {
    path: '/listen/',
    title: `Listen Live | ${station.name}`,
    description: `Listen to ${station.name} online and find the station’s configured listening options.`,
    kind: 'listen',
  },
  {
    path: '/about/',
    title: `About the Station | ${station.name}`,
    description: `Learn about ${station.name}, a community radio station.`,
    kind: 'about',
  },
  {
    path: '/schedule/',
    title: `Radio Schedule | ${station.name}`,
    description: `Browse the listed broadcast days and times in the ${station.name} weekly radio schedule.`,
    kind: 'schedule',
  },
  {
    path: '/presenters/',
    title: `Presenters | ${station.name}`,
    description: `Meet the presenters listed by ${station.name} and open their individual profiles.`,
    kind: 'presenters',
  },
  {
    path: '/programmes/',
    title: `Programmes | ${station.name}`,
    description: `Explore programme profiles and listed broadcast times for ${station.name}.`,
    kind: 'programmes',
  },
  {
    path: '/community/',
    title: `Community Updates | ${station.name}`,
    description: `Station announcements and community updates from ${station.name}.`,
    kind: 'community',
  },
  {
    path: '/events/',
    title: `Events | ${station.name}`,
    description: `Station-approved community events and outside broadcasts listed by ${station.name}.`,
    kind: 'events',
  },
  {
    path: '/advertise/',
    title: `Advertise | ${station.name}`,
    description: `Find advertising information and contact ${station.name} about a booking.`,
    kind: 'advertise',
  },
  {
    path: '/contact/',
    title: `Contact the Station | ${station.name}`,
    description: `Contact ${station.name} using the station's listed studio, enquiries and email details.`,
    kind: 'contact',
  },
];

export const staticPages = [
  ...pages,
  ...presenters.map((presenter): SitePage => ({
    path: `/presenters/${presenter.id}/`,
    title: `${presenter.radioName || presenter.fullName} | Presenter | ${station.name}`,
    description: `Read the presenter profile for ${presenter.radioName || presenter.fullName} at ${station.name}.`,
    kind: 'presenter',
    id: presenter.id,
  })),
  ...scheduledProgrammes.map((programme): SitePage => ({
    path: `/programmes/${programme.id}/`,
    title: `${programme.name} | Programme | ${station.name}`,
    description: `View the programme profile, listed broadcast days and times for ${programme.name} on ${station.name}.`,
    kind: 'programme',
    id: programme.id,
  })),
];

const notFoundPage: SitePage = {
  path: '/404.html',
  title: `Page Not Found | ${station.name}`,
  description: `This page could not be found on ${station.name}.`,
  kind: 'not-found',
};

export function getPageForPath(pathname: string): SitePage {
  const normalizedPath =
    pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return staticPages.find((page) => page.path === normalizedPath) ?? notFoundPage;
}
