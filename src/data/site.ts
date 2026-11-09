/*
  All the text content for the homepage lives here, separate from the layout.
  To change a description, rating or link, edit it in this file.

  Anything set to `null` is MISSING: the page shows a yellow
  "missing" tag in its place until you fill it in.
*/
import { units as unitPages } from './units';
import hostPhoto from '../assets/host.jpg';

export const site = {
	name: 'Pyrotima Apartments',
	tagline: 'Zadar Old Town · Croatia',
	address: {
		street: 'Done Ive Prodana 12',
		city: 'Zadar, Croatia',
		short: 'Done Ive Prodana 12, Zadar',
		// The Pyrotima Apartments listing on Google Maps, used by the embedded
		// map and the "Open in Google Maps" links
		mapsCid: '1542722059888687924',
		mapsUrl: 'https://www.google.com/maps?cid=1542722059888687924',
	},
	// `phone` is how the number is shown; `phoneLink` is the international
	// version that phones dial when someone taps it
	phone: '092 423 7328' as string | null,
	phoneLink: '+385924237328',
	email: 'info@pyrotima.apartments' as string | null,
	// Google Analytics 4. Only loads on the live site, after the visitor accepts
	// analytics cookies (src/components/CookieConsent.astro).
	analyticsId: 'G-CX2LPZPXDF',
};

// "Meet your host" section (src/components/Host.astro), from the Airbnb profile.
// Set `photo` to null to show the host's initial in a green circle instead.
export const host = {
	name: 'Ante',
	since: 'Started hosting in 2022',
	photo: hostPhoto as ImageMetadata | null,
	facts: ['Born in the 80s', 'Fun fact: homebrewer', 'Speaks English', 'Lives in Zadar, Croatia'],
	phone: '+385 92 423 7328',
	phoneLink: '+385924237328',
	email: 'agarzina@gmail.com',
	// Messaging apps the host answers on, shown as buttons under the phone and
	// email. Remove a line to hide that app. Telegram: if the host sets a
	// @username, use https://t.me/<username> instead (more reliable than the
	// phone number, which depends on the host's Telegram privacy settings).
	messaging: [
		{ name: 'WhatsApp', href: 'https://wa.me/385924237328' },
		{ name: 'Viber', href: 'viber://chat?number=%2B385924237328' },
		{ name: 'Telegram', href: 'https://t.me/+385924237328' },
		{ name: 'SMS', href: 'sms:+385924237328' },
	],
};

export const units = [
	{
		id: 'room',
		number: '01',
		name: 'Room',
		facts: 'Up to 2 guests · Queen-size bed · Private bathroom',
		description:
			'A room with a queen-size bed, its own private bathroom, a small fridge, a kettle and a fold-out table for two. Air-conditioning, free WiFi and a flat-screen TV.',
		image: 'room',
		imageAlt: 'Room with queen-size bed, wardrobe and fold-out table',
	},
	{
		id: 'studio',
		number: '02',
		name: 'Studio',
		facts: 'Up to 2 guests · Queen-size bed · Kitchen',
		description:
			'A bright studio with a queen-size bed, its own kitchen and a private bathroom. Air-conditioning, free WiFi and a flat-screen TV.',
		image: 'studio',
		imageAlt: 'Studio with queen-size bed',
	},
	{
		id: 'two-bedroom',
		number: '03',
		name: 'Two-Bedroom Apartment',
		facts: 'Up to 4 guests · Two bedrooms · Kitchen',
		description:
			'Two bedrooms, a living room with a sofa bed, a dining area and a fully equipped kitchen. Air-conditioning, free WiFi and a flat-screen TV.',
		image: 'twoBedroom',
		imageAlt: 'Two-Bedroom Apartment living room',
	},
] as const;

// "What guests have said" cards. `site` picks the logo and colours
// (Google shows stars; Booking.com shows its blue score badge).
export const ratings = [
	{
		site: 'google',
		score: '4.6',
		outOf: '5',
		label: 'Pyrotima Apartments',
		source: '35 reviews on Google',
		url: 'https://www.google.com/maps/place/Pyrotima+Apartments/data=!4m2!3m1!1s0x4761fb56dad355e9:0x1568d98a2ed2fb34',
		linkText: 'Read Google reviews →',
	},
	{
		site: 'booking',
		score: '9.3',
		outOf: '10',
		label: 'Two-Bedroom Apartment',
		source: 'Booking.com guest score',
		url: 'https://www.booking.com/hotel/hr/pyrotima-apartments.html',
		linkText: 'View on Booking.com →',
	},
	{
		site: 'booking',
		score: '8.6',
		outOf: '10',
		label: 'Studio and Room',
		source: 'Booking.com guest score · couples rated the location 9.7',
		url: 'https://www.booking.com/hotel/hr/piccola-pyrotima.html',
		linkText: 'View on Booking.com →',
	},
] as const;

// "Also listed on" rows under the ratings. `site` picks the logo.
export const listings = [
	{
		site: 'expedia',
		name: 'Expedia',
		detail: 'All three units',
		url: 'https://www.expedia.com/Zadar-Hotels-Pyrotima-Apartments.h38536339.Hotel-Information',
	},
	// One Airbnb listing per unit (links live in src/data/units.ts)
	...unitPages.map((unit) => ({ site: 'airbnb', name: 'Airbnb', detail: unit.name, url: unit.airbnbUrl })),
] as { site: 'expedia' | 'airbnb'; name: string; detail: string; url: string }[];

export const nearby = [
	{
		title: 'Around the corner',
		places: [
			['Duke’s Palace', '50 m'],
			['Zadar People’s Square', '50 m'],
			['Five Wells Square', '100 m'],
			['Museum of Illusions Zadar', '100 m'],
			['The Museum of Ancient Glass', '100 m'],
			['The Captain’s Tower', '150 m'],
			['Queen Jelena Madijevka Park', '200 m'],
			['Zadar Land City Gate', '300 m'],
			['Citadela', '300 m'],
			['Zadar National Museum', '400 m'],
		],
	},
	{
		title: 'Top attractions',
		places: [
			['Archaeological Museum Zadar', '400 m'],
			['Vladimir Nazor Park', '400 m'],
			['Roman Forum', '450 m'],
			['Palace of the Governor General', '800 m'],
			['Greeting to the Sun', '900 m'],
		],
	},
	{
		title: 'Beaches',
		places: [
			['Kolovare Beach', '1.1 km'],
			['Maestrala Beach', '1.2 km'],
			['Karma Beach', '1.7 km'],
			['Podbrig Beach', '2.5 km'],
			['Uskok Beach', '3.2 km'],
		],
	},
];

// "Good to know" on the homepage
export const goodToKnow = [
	{ label: 'Check-in', value: '2:00 pm – midnight' },
	{ label: 'Check-out', value: 'By 10:00 am' },
	{ label: 'Pets', value: 'Not allowed' },
	{ label: 'Airport shuttle', value: 'Available on request' },
];
