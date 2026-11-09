/*
  Structured data (JSON-LD): a machine-readable description of the property
  that search engines like Google read alongside the page.
  Docs: https://schema.org/LodgingBusiness and https://schema.org/Accommodation

  Only facts already shown on the site are used. Ratings are left out on
  purpose: Google doesn't allow marking up scores from Booking.com or
  Google reviews on the property's own site.
*/
import { site } from './site';
import { units, unitUrl, expediaUrl, type Unit, type UnitSlug } from './units';

// How schema.org describes each unit
const unitTypes: Record<UnitSlug, { type: 'Room' | 'Apartment'; bedrooms?: number }> = {
	room: { type: 'Room' },
	studio: { type: 'Apartment' },
	'two-bedroom': { type: 'Apartment', bedrooms: 2 },
};

const abs = (path: string, base: URL) => new URL(path, base).href;
const businessId = (base: URL) => abs('/#pyrotima-apartments', base);

const address = {
	'@type': 'PostalAddress',
	streetAddress: site.address.street,
	addressLocality: 'Zadar',
	addressCountry: 'HR',
};

const amenity = (name: string) => ({ '@type': 'LocationFeatureSpecification', name, value: true });

// One unit, as a schema.org Room or Apartment
const accommodation = (unit: Unit, base: URL) => {
	const { type, bedrooms } = unitTypes[unit.slug];
	return {
		'@type': type,
		'@id': abs(`${unitUrl(unit.slug)}#accommodation`, base),
		name: unit.name,
		url: abs(unitUrl(unit.slug), base),
		description: unit.meta,
		image: abs(`/img/og-${unit.slug}.jpg`, base),
		occupancy: { '@type': 'QuantitativeValue', maxValue: unit.maxGuests },
		...(bedrooms && { numberOfBedrooms: bedrooms }),
		amenityFeature: [amenity('Free WiFi'), amenity('Air-conditioning')],
		petsAllowed: false,
		smokingAllowed: false,
	};
};

// Homepage: the property and its three units
export const propertySchema = (base: URL) => ({
	'@context': 'https://schema.org',
	'@type': 'LodgingBusiness',
	'@id': businessId(base),
	name: site.name,
	url: abs('/', base),
	description:
		'A two-bedroom apartment, a studio and a room in Zadar Old Town, a few steps from the Duke’s Palace.',
	image: abs('/img/og-home.jpg', base),
	address,
	hasMap: site.address.mapsUrl,
	telephone: site.phoneLink,
	email: site.email ?? undefined,
	checkinTime: '14:00',
	checkoutTime: '10:00',
	petsAllowed: false,
	smokingAllowed: false,
	numberOfRooms: units.length,
	amenityFeature: [amenity('Free WiFi'), amenity('Air-conditioning')],
	// The property's listings elsewhere
	sameAs: [
		site.address.mapsUrl,
		...new Set(units.map((u) => u.bookingUrl)),
		...units.map((u) => u.airbnbUrl),
		expediaUrl,
	],
	containsPlace: units.map((unit) => accommodation(unit, base)),
});

// Unit pages: the unit (part of the property) and the Home › Unit trail
export const unitSchema = (unit: Unit, base: URL) => [
	{
		'@context': 'https://schema.org',
		...accommodation(unit, base),
		containedInPlace: {
			'@type': 'LodgingBusiness',
			'@id': businessId(base),
			name: site.name,
			url: abs('/', base),
			address,
			telephone: site.phoneLink,
		},
	},
	{
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: site.name, item: abs('/', base) },
			{ '@type': 'ListItem', position: 2, name: unit.name, item: abs(unitUrl(unit.slug), base) },
		],
	},
];
