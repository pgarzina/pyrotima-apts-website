/*
  Text for the Privacy policy (/privacy/) and Legal notice (/legal-notice/).
  Copied word for word from the design (Legal.dc.html).

  TEMPLATE: anything in [square brackets] still needs filling in. It shows
  highlighted in yellow on the page until you replace it. Have the finished
  text checked by a lawyer or accountant, then remove the "Template" notice
  in src/components/LegalPage.astro.
*/
import { site } from './site';

type Section = { heading: string; paragraphs: string[] };

export const privacyUpdated = '[date]';

export const privacy: Section[] = [
	{
		heading: 'Who we are',
		paragraphs: [
			`Pyrotima Apartments, Done Ive Prodana 12, Zadar, Croatia, is operated by [owner name / company name], OIB [number]. We are responsible for the personal data described in this policy. You can reach us at ${site.email} or ${site.phone}.`,
		],
	},
	{
		heading: 'What data we collect',
		paragraphs: [
			'When you contact us by email or phone, we receive your name, contact details and whatever you include in your message.',
			'When you book through the booking engine on this site, the details you enter (name, contact details, stay dates, number of guests, payment details) are processed by our booking provider Rentlio on our behalf.',
			'As required by Croatian law, we record guest identity details at check-in and register guests with the tourist board through the eVisitor system.',
		],
	},
	{
		heading: 'Why we use it',
		paragraphs: [
			'We use your data to answer your questions, manage your booking and stay, meet our legal obligations (guest registration, tourist tax, accounting) and, where you have agreed, to stay in touch. The legal bases are the performance of a contract, legal obligation and, where applicable, your consent.',
		],
	},
	{
		heading: 'Who we share it with',
		paragraphs: [
			'Rentlio (booking engine and property management) [and the payment provider used by Rentlio].',
			'Booking platforms, if you book through them: Booking.com, Expedia or Airbnb. Their own privacy policies apply.',
			'Google, if you open the map on this site. The map is provided by Google Maps.',
			'Public authorities where the law requires it, such as the eVisitor guest registration system.',
		],
	},
	{
		heading: 'Cookies',
		paragraphs: [
			'This site does not use advertising or analytics cookies. [Update this section if analytics or other tracking is added.] The booking engine and map may set their own cookies when you use them.',
		],
	},
	{
		heading: 'How long we keep it',
		paragraphs: [
			'We keep booking and guest records for as long as Croatian tax and tourism law requires, and email correspondence for [period]. After that we delete it.',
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
	{ label: 'Operator', value: '[Owner name or company name]' },
	{ label: 'Address', value: 'Done Ive Prodana 12, Zadar, Croatia' },
	{ label: 'OIB', value: '[Personal identification number]' },
	{
		label: 'Registration',
		value: '[Category and registration number of the accommodation, issued by the Zadar County office]',
	},
	{ label: 'VAT', value: '[VAT number, or “Not in the VAT system”]' },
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
];
