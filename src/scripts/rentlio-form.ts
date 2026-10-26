/*
  Shared behaviour for the Rentlio booking forms (unit pages and homepage).

  Rentlio needs dates as DD-MM-YYYY, so the date pickers' YYYY-MM-DD values
  are converted into the hidden `from` and `to` fields when the form is sent.
  Also stops check-out being picked before check-in.
*/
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

	form.addEventListener('submit', () => {
		fromField.value = toRentlio(from.value);
		toField.value = toRentlio(to.value);
		// Leave out empty date fields so Rentlio shows its own calendar
		fromField.disabled = !fromField.value;
		toField.disabled = !toField.value;
	});

	// Coming back with the browser's Back button: re-enable the fields
	window.addEventListener('pageshow', () => {
		fromField.disabled = false;
		toField.disabled = false;
	});
});
