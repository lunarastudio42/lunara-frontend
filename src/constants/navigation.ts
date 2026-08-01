export const mainNav = [
  { title: 'All', href: '/properties', emoji: '🌐' },
  { title: 'Homes', href: '/properties?category=villas', emoji: '🏡' },
  { title: 'Experiences', href: '/experiences', emoji: '🎈' },
  { title: 'Services', href: '/properties?category=services', emoji: '🛎️' },
];

export const userNav = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'My Bookings', href: '/dashboard/bookings' },
  { title: 'Wishlist', href: '/dashboard/wishlist' },
  { title: 'Profile Settings', href: '/dashboard/profile' },
];

export const adminNav = [
  { title: 'Dashboard', href: '/admin' },
  { title: 'Properties', href: '/admin/properties' },
  { title: 'Enquiries', href: '/admin/enquiries' },
  { title: 'Partners', href: '/admin/partners' },
  { title: 'Users', href: '/admin/users' },
  { title: 'Reviews', href: '/admin/reviews' },
  { title: 'Newsletter', href: '/admin/newsletter' },
  { title: 'Contact Msgs', href: '/admin/contact' },
];

export const footerLinks = {
  company: [
    { title: 'About Lunara', href: '/about' },
    { title: 'Our Team', href: '/team' },
    { title: 'Careers', href: '/careers' },
    { title: 'Partner with Us', href: '/partner' },
    { title: 'Admin Portal', href: '/login?returnUrl=/admin' },
  ],
  support: [
    { title: 'Contact Us', href: '/contact' },
    { title: 'FAQ', href: '/faq' },
    { title: 'Cancellation Policy', href: '/cancellation' },
  ],
  legal: [
    { title: 'Terms of Service', href: '/terms' },
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Cookie Policy', href: '/cookies' },
  ],
};
