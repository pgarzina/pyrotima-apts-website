/*
  Shared behaviour for the Rentlio booking forms (unit pages and homepage).

  Rentlio needs dates as DD-MM-YYYY, so the date pickers' YYYY-MM-DD values
  are converted into the hidden `from` and `to` fields when the form is sent.
  Also stops check-out being picked before check-in.

  If the visitor accepted analytics, sending the form also records a
  `booking_engine_click` event in Google Analytics (see CookieConsent.astro).
  The browser only fires 'submit' once the form is valid. The visitor waits
  for up to a second while the event is sent, then continues to Rentlio.
  No dates, names, links or other personal details are sent.
*/
declare global {
	interface Window {
		pyrotimaAnalytics?: { track: (name: string, params: Record<string, unknown>) => boolean };
	}
}

// Number of nights between two YYYY-MM-DD dates
const nightsBetween = (from: string, to: string) =>
	Math.round((Date.parse(to) - Date.parse(from)) / (24 * 60 * 60 * 1000));

const toRentlio = (value: string) => (value ? value.split('-').reverse().join('-') : '');

// The day after a YYYY-MM-DD date, as YYYY-MM-DD
const dayAfter = (value: string) => {
	const date = new Date(`${value}T12:00:00`);
	date.setDate(date.getDate() + 1);
	return date.toISOString().slice(0, 10);
};

document.querySelectorAll<HTMLFormElement>('[data-rentlio-form]').forEach((form) => {
	const from = form.querySelector<HTMLInputElement>('[data-rentlio-date="from"]')!;
	const to = form.querySelector<HTMLInputElement>('[data-rentlio-date="to"]')!;
	const fromField = form.querySelector<HTMLInputElement>('[data-rentlio-from]')!;
	const toField = form.querySelector<HTMLInputElement>('[data-rentlio-to]')!;
	// 'sending' while the analytics event is on its way, so a second click can't count twice
	let tracking: 'idle' | 'sending' = 'idle';

	// Earliest dates: today for check-in, the day after check-in for check-out
	const today = new Date();
	const todayValue = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
		.toISOString()
		.slice(0, 10);
	from.min = todayValue;
	to.min = dayAfter(todayValue);

	from.addEventListener('change', () => {
		if (!from.value) return;
		to.min = dayAfter(from.value);
		if (to.value && to.value < to.min) to.value = '';
	});

	form.addEventListener('submit', (event) => {
		if (tracking === 'sending') {
			event.preventDefault();
			return;
		}
		fromField.value = toRentlio(from.value);
		toField.value = toRentlio(to.value);
		// Leave out empty date fields so Rentlio shows its own calendar
		fromField.disabled = !fromField.value;
		toField.disabled = !toField.value;

		// Which unit: fixed on unit pages, the chosen option on the homepage
		const unitChoice = form.querySelector<HTMLSelectElement>('[data-unit-choice]');
		const unit = unitChoice?.selectedOptions[0]?.dataset ?? form.dataset;
		const accommodation = unit.accommodation;
		// A fixed short name set when the site is built, never the full Rentlio link
		const bookingEngine = unit.bookingEngine;
		const guests = form.querySelector<HTMLSelectElement>('[name="adults"]')?.value;

		let sent = false;
		const continueToRentlio = () => {
			if (sent) return;
			sent = true;
			form.submit(); // doesn't fire 'submit' again
		};

		const tracked = window.pyrotimaAnalytics?.track('booking_engine_click', {
			accommodation_type: accommodation,
			button_location: form.dataset.trackLocation,
			booking_engine: bookingEngine,
			guests: Number(guests),
			has_dates: Boolean(from.value && to.value),
			nights: from.value && to.value ? nightsBetween(from.value, to.value) : undefined,
			event_callback: continueToRentlio,
			event_timeout: 1000,
		});
		if (!tracked) return; // no consent: the form goes straight to Rentlio

		event.preventDefault();
		tracking = 'sending';
		setTimeout(continueToRentlio, 1200); // in case GA never answers
	});

	// Coming back with the browser's Back button: re-enable the fields
	window.addEventListener('pageshow', () => {
		fromField.disabled = false;
		toField.disabled = false;
		tracking = 'idle';
	});
});

export {}; // makes this file a module, so `declare global` above works
