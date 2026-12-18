// Single source of truth for contact details and WhatsApp messages (PRD sections 8 and 13).
// Values marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: 'Venkatesh',
  url: 'https://venkatesh.me',
  // PLACEHOLDER: country code + number, digits only, e.g. 919876543210
  whatsappNumber: '91XXXXXXXXXX',
  // PLACEHOLDER
  email: 'hello@venkatesh.me',
  // PLACEHOLDER
  hours: 'Monday to Saturday, 10 am to 7 pm IST',
  // PLACEHOLDER: Google Analytics measurement ID (e.g. G-XXXXXXXXXX). Leave empty to disable analytics.
  analyticsId: '',
};

export const messages = {
  general: 'Hi Venkatesh, I saw your website and would like to discuss a project for my business.',
  website: 'Hi Venkatesh, I saw your website and would like to discuss a website for my business.',
  ai: 'Hi Venkatesh, I saw your website and would like to discuss AI automation for my business.',
  app: 'Hi Venkatesh, I saw your website and would like to discuss an app for my business.',
} as const;

export type MessageKey = keyof typeof messages;

export const waLink = (key: MessageKey = 'general') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(messages[key])}`;

export const isPlaceholder = site.whatsappNumber.includes('X');
