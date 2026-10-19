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

// Order matters: Room → Studio → Two-Bedroom everywhere on the site.
export const units: Unit[] = [
	{
		slug: 'room',
		name: 'Room',
		short: 'room',
		rating: '8.6',
		bookingUrl: 'https://www.booking.com/hotel/hr/piccola-pyrotima.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35312861',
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
			photo('room.jpg', 'Room with queen-size bed, wardrobe and fold-out table'),
			photo('room-2.jpg', 'Bed and wardrobe'),
			photo('room-3.jpg', 'Bed with TV on the wall'),
			photo('room-bath-1.jpg', 'Private bathroom'),
			photo('room-view.jpg', 'View from the window onto the street'),
			photo('room-bath-2.jpg', 'Bathroom with shower'),
			photo('room-bath-3.jpg', 'Bathroom'),
			photo('room-4.jpg', 'Fold-out table and chairs'),
			photo('room-5.jpg', 'Room towards the entrance'),
			photo('room-6.jpg', 'Room from the doorway'),
			photo('room-bath-4.jpg', 'Bathroom window'),
		],
	},
	{
		slug: 'studio',
		name: 'Studio',
		short: 'studio',
		rating: '8.6',
		bookingUrl: 'https://www.booking.com/hotel/hr/piccola-pyrotima.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35759231',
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
		photos: [photo('studio.jpg', 'Studio with queen-size bed')],
		// MISSING: more Studio photos. Add each to `photos` above and delete its line here.
		missingPhotos: [
			'Studio kitchen photo · not yet supplied',
			'Studio bathroom photo · not yet supplied',
			'Studio table photo · not yet supplied',
			'Studio photo · not yet supplied',
		],
	},
	{
		slug: 'two-bedroom',
		name: 'Two-Bedroom Apartment',
		short: 'apartment',
		rating: '9.3',
		bookingUrl: 'https://www.booking.com/hotel/hr/pyrotima-apartments.html',
		airbnbUrl: 'https://www.airbnb.com/rooms/35799330',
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
			photo('two-bedroom-living.jpg', 'Living room with sofa and dining table'),
			photo('two-bedroom-bedroom.jpg', 'Bedroom'),
			photo('two-bedroom-kitchen.jpg', 'Kitchen'),
			photo('two-bedroom-dining.jpg', 'Dining table'),
			photo('two-bedroom-bedroom-3.jpg', 'Second bedroom'),
			photo('two-bedroom-living-2.jpg', 'Living room'),
			photo('two-bedroom-bedroom-2.jpg', 'Bedroom with mirror'),
			photo('two-bedroom-desk.jpg', 'Desk'),
			photo('two-bedroom-bedroom-3b.jpg', 'Second bedroom'),
		],
	},
];

export const unitUrl = (slug: UnitSlug) => `/units/${slug}/`;

// "Good to know" — the same on every unit page.
// TO CONFIRM: check-in, check-out and pets came from an AI-generated overview.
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
