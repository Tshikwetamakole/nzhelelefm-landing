import type { AdvertisingRate, AdvertisingService } from '../types/content';

export const advertisingServices: AdvertisingService[] = [
  {
    id: 'radio-advertising-campaigns',
    title: 'Radio Advertising Campaigns',
  },
  {
    id: 'business-promotions',
    title: 'Business Promotions',
  },
  {
    id: 'event-announcements',
    title: 'Event Announcements',
  },
  {
    id: 'church-community-notices',
    title: 'Church & Community Notices',
  },
  {
    id: 'brand-awareness-campaigns',
    title: 'Brand Awareness Campaigns',
  },
  {
    id: 'voice-over-recording',
    title: 'Voice Over Recording',
  },
  {
    id: 'sponsored-interviews',
    title: 'Sponsored Interviews',
  },
  {
    id: 'public-service-announcements',
    title: 'Public Service Announcements',
  },
  {
    id: 'promotional-mentions-live-reads',
    title: 'Promotional Mentions & Live Reads',
  },
];

export const dailyAdvertisingRates: AdvertisingRate[] = [
  { label: '06H00-09H00', rate: 'R200' },
  { label: '09H00-12H00', rate: 'R150' },
  { label: '12H00-14H00', rate: 'R150' },
  { label: '14H00-16H00', rate: 'R200' },
  { label: '16H00-18H00', rate: 'R200' },
  { label: '18H00-21H00', rate: 'R150' },
  { label: '21H00-00H00', rate: 'R100' },
];

export const monthlyAdvertisingRates: AdvertisingRate[] = [
  { label: '06H00-09H00', rate: 'R120' },
  { label: '09H00-12H00', rate: 'R80' },
  { label: '12H00-14H00', rate: 'R80' },
  { label: '14H00-16H00', rate: 'R120' },
  { label: '16H00-18H00', rate: 'R120' },
  { label: '18H00-21H00', rate: 'R120' },
  { label: '21H00-00H00', rate: 'R80' },
];

export const interviewRates: AdvertisingRate[] = [
  { label: '3 min', rate: 'R350' },
  { label: '5 min', rate: 'R500' },
  { label: '10 min', rate: 'R1000' },
  { label: '15 min', rate: 'R1400' },
  { label: '30 min', rate: 'R2500' },
];

export const outsideBroadcastRates: AdvertisingRate[] = [
  { label: '30 min', rate: 'R1500' },
  { label: '1 hour', rate: 'R1800' },
  { label: '2 hours', rate: 'R2200' },
  { label: '3 hours', rate: 'R2400' },
  { label: '4 hours', rate: 'R3200' },
];
