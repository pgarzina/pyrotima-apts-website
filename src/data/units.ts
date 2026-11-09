/*
  Content for the unit pages (/units/room/, /units/studio/, /units/two-bedroom/).
  Copied word for word from the approved design (Unit.dc.html) — the owner has
  approved every string, so don't add amenities or other details.

  Owner's content rules:
  - Never mention soundproofing.
  - Airport shuttle: only "Available on request", no price.
  - Always "queen-size bed", never "double".

  Photos are file names in src/assets/. The first photo is the gallery's main
  photo and the image on "Other units" cards.
*/
import type { ImageMetadata } from 'astro';

// Every photo in src/assets/, looked up by file name. A typo in a file name
// below stops the build with a clear error instead of showing a broken image.
const assetFiles = import.meta.glob<ImageMetadata>('../assets/*.jpg', {
	eager: true,
	import: 'default',
});

function photo(file: string, alt: string) {
	const src = assetFiles[`../assets/${file}`];
	if (!src) throw new Error(`Unit photo not found: src/assets/${file}`);
	return { src, alt };
}

export type UnitSlug = 'room' | 'studio' | 'two-bedroom';

export type Unit = {
	slug: UnitSlug;
	name: string; // "Room"
	short: string; // used in "About the {short}"
	rating: string; // Booking.com score
	bookingUrl: string; // Booking.com listing
	airbnbUrl: string; // Airbnb listing
	rentlioUrl: string | null; // Rentlio booking page; null = not supplied yet (placeholder)
	maxGuests: number; // options in the booking form's "Guests" list
	meta: string; // description for search results and social previews
	facts: string[];
	line: string; // one-line summary for "Other units" cards
	about: string[]; // paragraphs
	amenities: { title: string; items: string[] }[];
	photos: { src: ImageMetadata; alt: string }[];
	missingPhotos?: string[]; // PLACEHOLDER labels: remove each one when the photo arrives
};

export const expediaUrl =
	'https://www.expedia.com/Zadar-Hotels-Pyrotima-Apartments.h38536339.Hotel-Information';

// Order matters: Two-Bedroom → Studio → Room everywhere on the site.
export const units: Unit[] = [
	{
		slug: 'two-bedroom',
		name: 'Two-Bedroom Apartment',
		short: 'apartment',
		rating: '9.3',
		bookingUrl: 'https://www.booking.com/hotel/hr/pyrotima-apartments.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35799330',
		rentlioUrl: 'https://pyrotima-two-bed-apt.book.rentl.io/',
		maxGuests: 4,
		meta: 'A two-bedroom apartment with living room, sofa bed and fully equipped kitchen in Zadar Old Town, for up to 4 guests. Rated 9.3 on Booking.com.',
		facts: ['Up to 4 guests', 'Two bedrooms', 'Living room', 'Kitchen'],
		line: 'Two bedrooms, living room with sofa bed, dining area and kitchen.',
		about: [
			'Two bedrooms, a living room with a sofa bed, a dining table and a fully equipped kitchen with a stovetop, microwave and refrigerator. There is also a desk.',
			'The building has one entrance into a small lobby, and each unit has its own private entrance from there.',
		],
		amenities: [
			{
				title: 'Bedrooms',
				items: [
					'Two bedrooms',
					'Bed linens',
					'Extra pillows and blankets',
					'Room-darkening shades',
					'Wardrobe and hangers',
					'Iron',
				],
			},
			{ title: 'Living area', items: ['Sofa bed', 'Dining table', 'Desk', '55-inch HDTV with premium cable'] },
			{
				title: 'Kitchen',
				items: [
					'Stove',
					'Microwave',
					'Refrigerator',
					'Electric kettle',
					'Pots, pans and cooking basics',
					'Dishes and cutlery',
				],
			},
			{
				title: 'Bathroom',
				items: [
					'Private bathroom',
					'Shower',
					'Hot water',
					'Hairdryer',
					'Shampoo, body soap and shower gel',
					'Towels and toilet paper',
				],
			},
			{ title: 'Comfort', items: ['Air-conditioning', 'Heating', 'Free WiFi'] },
			{ title: 'Family', items: ['Crib', 'Travel crib', 'High chair'] },
			{ title: 'Safety', items: ['Fire extinguisher', 'First aid kit'] },
			{
				title: 'Arrival and stays',
				items: ['Private entrance', 'Self check-in with lockbox', 'Long-term stays (28+ nights)'],
			},
		],
		photos: [
			photo('two-bedroom-01.jpg', 'Living room with sofa and dining table'),
			photo('two-bedroom-02.jpg', 'Bedroom'),
			photo('two-bedroom-03.jpg', 'Kitchen'),
			photo('two-bedroom-04.jpg', 'Dining table'),
			photo('two-bedroom-05.jpg', 'Bathroom'),
			photo('two-bedroom-06.jpg', 'Living and dining area'),
			photo('two-bedroom-07.jpg', 'Living and dining area'),
			photo('two-bedroom-08.jpg', 'Living room with sofa'),
			photo('two-bedroom-09.jpg', 'Sofa bed and dining table'),
			photo('two-bedroom-10.jpg', 'Dining table and TV'),
			photo('two-bedroom-11.jpg', 'Coffee table and armchair'),
			photo('two-bedroom-12.jpg', 'Living room'),
			photo('two-bedroom-13.jpg', 'Dining and coffee tables'),
			photo('two-bedroom-14.jpg', 'Dining table'),
			photo('two-bedroom-15.jpg', 'Bedroom'),
			photo('two-bedroom-16.jpg', 'Bedroom'),
			photo('two-bedroom-17.jpg', 'Bedroom with wardrobe'),
			photo('two-bedroom-18.jpg', 'Bedroom with mirror'),
			photo('two-bedroom-19.jpg', 'Bedroom with desk'),
			photo('two-bedroom-20.jpg', 'Bedroom'),
			photo('two-bedroom-21.jpg', 'Bedroom'),
			photo('two-bedroom-22.jpg', 'Bedroom'),
			photo('two-bedroom-23.jpg', 'Bedroom'),
			photo('two-bedroom-24.jpg', 'Desk'),
			photo('two-bedroom-25.jpg', 'Desk and mirror'),
			photo('two-bedroom-26.jpg', 'Desk and mirror'),
			photo('two-bedroom-27.jpg', 'Second bedroom'),
			photo('two-bedroom-28.jpg', 'Second bedroom'),
			photo('two-bedroom-29.jpg', 'Second bedroom'),
			photo('two-bedroom-30.jpg', 'Kitchen'),
			photo('two-bedroom-31.jpg', 'Kitchen'),
			photo('two-bedroom-32.jpg', 'Kitchen corner'),
			photo('two-bedroom-33.jpg', 'Bathroom'),
			photo('two-bedroom-34.jpg', 'Bathroom sink and shower'),
			photo('two-bedroom-35.jpg', 'Bathroom sink'),
			photo('two-bedroom-36.jpg', 'Bathroom'),
			photo('two-bedroom-37.jpg', 'View from the window onto the street'),
			photo('two-bedroom-38.jpg', 'View from the window onto the street'),
		],
	},
	{
		slug: 'studio',
		name: 'Studio',
		short: 'studio',
		rating: '8.6',
		bookingUrl: 'https://www.booking.com/hotel/hr/piccola-pyrotima.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35759231',
		rentlioUrl: 'https://pyrotima-room-and-studio.book.rentl.io/?unitTypeId=bb88bf8b-486e-49aa-be51-e3e682895066',
		maxGuests: 2,
		meta: 'A studio with a queen-size bed, own kitchen and private bathroom in Zadar Old Town, for up to 2 guests. Air-conditioning and free WiFi.',
		facts: ['Up to 2 guests', 'Queen-size bed', 'Kitchen', 'Private bathroom'],
		line: 'Queen-size bed, own kitchen, private bathroom.',
		about: [
			'A bright studio with a queen-size bed, its own kitchen with a stove, microwave and kitchenware. It has its own private bathroom.',
			'The building has one entrance into a small lobby, and each unit has its own private entrance from there.',
		],
		amenities: [
			{
				title: 'Bedroom',
				items: [
					'Queen-size bed',
					'Bed linens',
					'Extra pillows and blankets',
					'Room-darkening shades',
					'Wardrobe and hangers',
					'Iron',
				],
			},
			{
				title: 'Bathroom',
				items: [
					'Private bathroom',
					'Shower',
					'Hot water',
					'Hairdryer',
					'Shampoo, body soap and shower gel',
					'Towels and toilet paper',
				],
			},
			{
				title: 'Kitchen',
				items: [
					'Stove',
					'Microwave',
					'Refrigerator',
					'Toaster',
					'Electric kettle',
					'Pots, pans and cooking basics',
					'Dishes, cutlery and wine glasses',
				],
			},
			{ title: 'Comfort', items: ['Air-conditioning', 'Heating', 'Free WiFi', '42-inch HDTV with premium cable'] },
			{ title: 'Family', items: ['Travel crib', 'High chair'] },
			{ title: 'Safety', items: ['Fire extinguisher', 'First aid kit'] },
			{
				title: 'Arrival and stays',
				items: ['Private entrance', 'Self check-in with lockbox', 'Long-term stays (28+ nights)'],
			},
		],
		photos: [
			photo('studio-01.jpg', 'Studio with queen-size bed'),
			photo('studio-02.jpg', 'Studio with the bed and kitchen'),
			photo('studio-03.jpg', 'Kitchen'),
			photo('studio-04.jpg', 'Bathroom with shower'),
			photo('studio-05.jpg', 'Table set for two'),
			photo('studio-06.jpg', 'Bed and kitchen corner'),
			photo('studio-07.jpg', 'Queen-size bed'),
			photo('studio-08.jpg', 'Bed and wardrobe'),
			photo('studio-09.jpg', 'Wardrobe'),
			photo('studio-10.jpg', 'Kitchen and table'),
			photo('studio-11.jpg', 'Kitchen'),
			photo('studio-12.jpg', 'Kitchen counter'),
			photo('studio-13.jpg', 'Kitchen corner'),
			photo('studio-14.jpg', 'Studio towards the window'),
			photo('studio-15.jpg', 'Wardrobe and bathroom door'),
			photo('studio-16.jpg', 'Bathroom sink and mirror'),
			photo('studio-17.jpg', 'Bathroom sink'),
			photo('studio-18.jpg', 'Shower'),
			photo('studio-19.jpg', 'Bathroom'),
		],
	},
	{
		slug: 'room',
		name: 'Room',
		short: 'room',
		rating: '8.6',
		bookingUrl: 'https://www.booking.com/hotel/hr/piccola-pyrotima.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35312861',
		rentlioUrl: 'https://pyrotima-room-and-studio.book.rentl.io/?unitTypeId=8e32bbcd-4641-47a3-98fd-2043997c3369',
		maxGuests: 2,
		meta: 'A room with a queen-size bed and private bathroom in Zadar Old Town, for up to 2 guests. Air-conditioning, free WiFi, fridge and kettle.',
		facts: ['Up to 2 guests', 'Queen-size bed', 'Private bathroom'],
		line: 'Queen-size bed, private bathroom, small fridge and kettle.',
		about: [
			'A room with a queen-size bed and its own private bathroom, with a window onto the stone street below. There is a small fridge, an electric kettle and some kitchenware, plus a fold-out table with two small chairs.',
			'The building has one entrance into a small lobby, and each unit has its own private entrance from there.',
		],
		amenities: [
			{
				title: 'Bedroom',
				items: ['Queen-size bed', 'Bed linens', 'Extra pillows and blankets', 'Wardrobe and hangers', 'Iron'],
			},
			{
				title: 'Bathroom',
				items: ['Private bathroom', 'Shower', 'Hot water', 'Hairdryer', 'Shampoo', 'Towels, soap and toilet paper'],
			},
			{
				title: 'Kitchen corner',
				items: ['Small fridge', 'Electric kettle', 'Kitchenware', 'Fold-out table and two chairs'],
			},
			{
				title: 'Comfort',
				items: ['Air-conditioning', 'Heating', 'Free WiFi', 'Flat-screen TV', 'Mosquito net'],
			},
			{ title: 'Family', items: ['Crib'] },
			{ title: 'Privacy and safety', items: ['Lock on bedroom door', 'Fire extinguisher', 'First aid kit'] },
			{
				title: 'Arrival and stays',
				items: ['Private entrance', 'Self check-in with lockbox', 'Long-term stays (28+ nights)'],
			},
		],
		photos: [
			photo('room-01.jpg', 'Room with queen-size bed, wardrobe and fold-out table'),
			photo('room-02.jpg', 'Fold-out table and bed'),
			photo('room-03.jpg', 'Queen-size bed by the window'),
			photo('room-04.jpg', 'Private bathroom'),
			photo('room-05.jpg', 'Bed with TV on the wall'),
			photo('room-06.jpg', 'Bathroom with shower'),
			photo('room-07.jpg', 'Bed and fold-out table'),
			photo('room-08.jpg', 'Room towards the window'),
			photo('room-09.jpg', 'Fold-out table and two chairs'),
			photo('room-10.jpg', 'Wardrobe'),
			photo('room-11.jpg', 'Bathroom'),
			photo('room-12.jpg', 'Shower'),
		],
	},
];

export const unitUrl = (slug: UnitSlug) => `/units/${slug}/`;

// "Good to know" — the same on every unit page.
export const unitPolicies = [
	{ label: 'Check-in', value: '2:00 pm – midnight' },
	{ label: 'Check-out', value: 'By 10:00 am' },
	{ label: 'Pets', value: 'Not allowed' },
	{ label: 'Smoking', value: 'Not allowed' },
	{ label: 'Parking', value: 'Paid public parking nearby' },
	{ label: 'Airport shuttle', value: 'Available on request' },
	{ label: 'Access', value: 'Upper floors by stairs only' },
];

export const unitLocationNote =
	'50 m from the Duke’s Palace and People’s Square, 1.2 km from Maestrala Beach and 13 km from Zadar Airport.';
