export interface NavigationItem {
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { label: 'Listen live', href: '/listen/' },
  { label: 'About', href: '/about/' },
  { label: 'Schedule', href: '/schedule/' },
  { label: 'Presenters', href: '/presenters/' },
  { label: 'Programmes', href: '/programmes/' },
  { label: 'Community', href: '/community/' },
  { label: 'Events', href: '/events/' },
  { label: 'Advertise', href: '/advertise/' },
  { label: 'Contact', href: '/contact/' },
];

export const primaryNavigationItems = navigationItems.filter(
  (item) => item.href === '/listen/' || item.href === '/schedule/',
);

export const secondaryNavigationItems = navigationItems.filter(
  (item) => !primaryNavigationItems.includes(item),
);
