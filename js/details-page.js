import { items } from './data.js';
import { requireElement } from './dom.js';
import { findItem, renderDetails } from './details.js';

const refs = {
  title: requireElement('#item-title'),
  crumb: requireElement('#crumb-current'),
  image: requireElement('#item-image'),
  caption: requireElement('#item-caption'),
  definitions: requireElement('#item-definitions'),
  description: requireElement('#item-description'),
  program: requireElement('#item-program'),
};
const content = requireElement('#item-content');
const notFound = requireElement('#not-found');

const id = new URLSearchParams(window.location.search).get('id');
const item = id === null ? undefined : findItem(items, id);

if (item === undefined) {
  document.title = 'Позицію не знайдено – Каталог вправ';
  refs.title.textContent = 'Позицію не знайдено';
  refs.crumb.textContent = 'Не знайдено';
  notFound.hidden = false;
} else {
  renderDetails(item, refs);
  document.title = `${item.title} – Каталог вправ`;
  content.hidden = false;
}
