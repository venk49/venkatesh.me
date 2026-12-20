// Single source of truth for contact details and WhatsApp messages (PRD sections 8 and 13).

export const site = {
  name: 'Venkatesh',
  url: 'https://venkatesh.me',
  // Country code + number, digits only
  whatsappNumber: '918754569957',
  email: 'hello@venkatesh.me',
  hours: 'Monday to Saturday, 10 am to 7 pm IST',
  // Google Analytics measurement ID (e.g. G-XXXXXXXXXX). Leave empty to disable analytics.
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
