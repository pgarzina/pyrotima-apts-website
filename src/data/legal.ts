/*
  Text for the Privacy policy (/privacy/) and Legal notice (/legal-notice/).
  Copied word for word from the design (Legal.dc.html).

  Anything you put in [square brackets] shows highlighted in yellow on the
  page, as a reminder that it still needs filling in.
*/
import { site } from './site';

// `id` lets other pages link straight to a section, e.g. /privacy/#cookies
type Section = { heading: string; paragraphs: string[]; id?: string };

export const privacyUpdated = '1 November 2026';

export const privacy: Section[] = [
	{
		heading: 'Who we are',
		paragraphs: [
			`Pyrotima Apartments, Done Ive Prodana 12, Zadar, Croatia, is run by a private accommodation provider, who is responsible for the personal data described in this policy. You can reach us at ${site.email} or ${site.phone}.`,
		],
	},
	{
		heading: 'What data we collect',
		paragraphs: [
			'When you contact us by email or phone, we receive your name, contact details and whatever you include in your message.',
			'When you book through the booking engine on this site, the details you enter (name, contact details, stay dates, number of guests, payment details) are processed by our booking provider Rentlio on our behalf.',
			'As required by Croatian law, we record guest identity details at check-in and register guests with the tourist board through the eVisitor system.',
			'If you accept analytics cookies, Google Analytics collects information about how you use this site: the pages you visit, your approximate location (country and city), your device and browser type, how you arrived at the site, and whether you went on to our booking engine. We do not send your name, email address, booking dates or other details that directly identify you to Google Analytics.',
		],
	},
	{
		heading: 'Why we use it',
		paragraphs: [
			'We use your data to answer your questions, manage your booking and stay, meet our legal obligations (guest registration, tourist tax, accounting) and, where you have agreed, to stay in touch. The legal bases are the performance of a contract, legal obligation and, where applicable, your consent.',
			'With your consent, we use Google Analytics to understand how visitors use this site so we can improve it. The legal basis is your consent, which you can withdraw at any time.',
		],
	},
	{
		heading: 'Who we share it with',
		paragraphs: [
			'Rentlio (booking engine and property management), and the payment provider Rentlio uses to process card payments.',
			'Booking platforms, if you book through them: Booking.com, Expedia or Airbnb. Their own privacy policies apply.',
			'Google, if you choose to load the map on this site. The map is provided by Google Maps.',
			'Google Ireland Limited (Google Analytics), only if you accept analytics cookies. Google may also process this data in the United States, under the EU–US Data Privacy Framework.',
			'Public authorities where the law requires it, such as the eVisitor guest registration system.',
		],
	},
	{
		heading: 'Cookies',
		id: 'cookies',
		paragraphs: [
			'This site does not use advertising cookies. We use analytics cookies only if you accept them in the cookie banner.',
			'Your cookie choice: we save it in your browser’s local storage (not a cookie) so we don’t ask on every page. It is kept for 12 months, after which we ask again.',
			'Analytics cookies, only if you accept: _ga and _ga_CX2LPZPXDF, set by Google Analytics to tell visits and visitors apart. They expire after 2 years. Google signals and ad personalisation are switched off.',
			'You can change your choice at any time with “Cookie settings” at the bottom of every page. If you withdraw your consent, the analytics cookies are deleted.',
			'The Google map only loads if you click “Load Google Maps”. Google may then set its own cookies. The booking engine (Rentlio) may set its own cookies when you use it.',
		],
	},
	{
		heading: 'How long we keep it',
		paragraphs: [
			'We keep booking and guest records for as long as Croatian tax and tourism law requires, and emails for as long as needed to answer your question and handle any follow-up. After that we delete them.',
			'Google Analytics data is kept for 14 months.',
		],
	},
	{
		heading: 'Your rights',
		paragraphs: [
			`You can ask to see, correct or delete your personal data, restrict or object to its use, or receive it in a portable format. Email ${site.email}. You can also complain to the Croatian Personal Data Protection Agency (AZOP), azop.hr.`,
		],
	},
];

// Legal notice: the key details, shown as a grid
export const legalDetails = [
	{ label: 'Address', value: 'Done Ive Prodana 12, Zadar, Croatia' },
	{ label: 'Phone', value: site.phone },
	{ label: 'Email', value: site.email },
];

// Legal notice: the short sections under the grid
export const legalText: Section[] = [
	{
		heading: 'Content',
		paragraphs: [
			'We keep the information on this site accurate and up to date, but availability, amenities and booking terms can change. The terms shown at the time of booking apply.',
		],
	},
	{
		heading: 'Photos and text',
		paragraphs: [
			'Photos and text on this site belong to Pyrotima Apartments unless stated otherwise and may not be reused without permission.',
		],
	},
	{
		heading: 'Complaints',
		paragraphs: [
			`If something about your stay wasn’t right, please tell us. You can send a written complaint to ${site.email} or by post to Done Ive Prodana 12, Zadar, Croatia. We reply within 15 days.`,
		],
	},
];
