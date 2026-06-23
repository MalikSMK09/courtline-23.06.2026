import { AYO_DESCRIPTION_ID } from './ayoSnapshot.js';

export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://courtline.malikfajar.me';
export const BOOKING_URL = 'https://ayo.co.id/v/courtline';

export const VENUE = {
  name: 'Courtline',
  description: AYO_DESCRIPTION_ID,
  address: {
    street: 'Blue Sky Industrial Estate (BSI), Jalan Nanjung No. 2',
    locality: 'Cimahi Selatan',
    region: 'Jawa Barat',
    postalCode: '40533',
    country: 'ID',
  },
  phone: '+6281223527750',
  hours: 'Mo-Su 06:00-24:00',
  geo: {
    latitude: -6.9049455,
    longitude: 107.5334262,
  },
};
