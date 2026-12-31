export const station = {
  name: 'Nzhelele FM 103.0 Community Radio',
  frequency: '103.0 FM',
  tagline: 'Where Your Heart Is.',
  email: 'nzhelelefm@gmail.com',
  studioLine: '066 404 6732',
  enquiriesLine: '063 527 3250',
  musicEmail: 'nzhelelefmmusic@gmail.com',
  location: 'Muhanganei Complex, Siloam, Nzhelele, Limpopo, South Africa.',
  coverageArea: 'Nzhelele Valley and surrounding communities.',
  primaryLanguages: 'Primarily Tshivenda, with English and other relevant languages used where appropriate.',
  licensedIn: '2016',
  commencedOn: '12 March 2018',
  vision:
    'To be a leading, trusted and sustainable community radio station that informs, educates, entertains and empowers the people of Nzhelele and surrounding communities.',
  mission:
    'Nzhelele FM 103.0 Community Radio exists to serve, connect and empower its community by providing credible information, quality education, relevant entertainment and a platform for diverse community voices.',
  facebookPageUrl: 'https://www.facebook.com/NzheleleFmwhereyourheartis',
  logoPath: `${import.meta.env.BASE_URL}images/nzhelele_fm_logo_2x.png`,
  logoSrcSet: `${import.meta.env.BASE_URL}images/nzhelele_fm_logo_2x.png 2x, ${import.meta.env.BASE_URL}images/nzhelele_fm_logo_3x.png 3x`,
  heroImagePath: `${import.meta.env.BASE_URL}images/hero.jpg`,
  heroImageSrcSet: `${import.meta.env.BASE_URL}images/hero-640.jpg 640w, ${import.meta.env.BASE_URL}images/hero-960.jpg 960w, ${import.meta.env.BASE_URL}images/hero.jpg 1366w`,
};

export function getStudioWhatsappUrl(message: string): string {
  const phone = station.studioLine.replace(/\D/g, '').replace(/^0/, '27');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
