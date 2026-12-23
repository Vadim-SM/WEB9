const durationFormat = new Intl.NumberFormat('uk-UA', { style: 'unit', unit: 'second', unitDisplay: 'long' });
const dateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');

export function formatDuration(seconds) {
  return durationFormat.format(seconds);
}

export function formatDate(isoDate) {
  return dateFormat.format(new Date(isoDate));
}

export function pluralize(count, forms) {
  return forms[pluralRules.select(count)];
}

export function formatReps(count) {
  return `${count} ${pluralize(count, { one: 'раз', few: 'рази', many: 'разів', other: 'раза' })}`;
}

export function buildDetailsUrl(id) {
  return `details.html?${new URLSearchParams({ id })}`;
}
