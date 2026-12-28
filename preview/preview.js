'use strict';

const products = [
  ['hoco-c134a', 'HOCO C134A', 'شارژر دیواری', 'Wall charger', 'شارژر', 'Chargers'],
  ['hoco-e63', 'HOCO E63', 'هدست بلوتوث', 'Bluetooth headset', 'صوتی', 'Audio'],
  ['hp-x796c-64', 'HP x796C', 'فلش ۶۴ گیگابایت', '64 GB flash drive', 'فلش مموری', 'USB drives'],
  ['hoco-x96-60', 'HOCO X96', 'کابل ۶۰ وات', '60 W cable', 'کابل', 'Cables'],
  ['hadron-protector', 'Hadron', 'محافظ برق', 'Surge protector', 'محافظ برق', 'Power'],
  ['miller-hub4c', 'Miller HUB4C', 'هاب چهار پورت', 'Four-port hub', 'مبدل و هاب', 'Adapters']
];

const scene = document.querySelector('[data-orbit-scene]');
const categories = document.querySelector('#collections');
const grid = document.querySelector('.products');
for (const [id, model, title, titleEn, group, groupEn] of products) {
  const image = `<img src="assets/${id}.webp" alt="" width="100" height="100">`;
  scene.insertAdjacentHTML('beforeend', `<a href="#${id}" class="orbit-product" data-orbit-product>
    <span class="orbit-card">${image}<span data-en="${titleEn}">${title}</span></span></a>`);
  categories.lastElementChild.insertAdjacentHTML('beforebegin', `<a href="#${id}">${image}
    <strong data-en="${groupEn}">${group}</strong></a>`);
  grid.insertAdjacentHTML('beforeend', `<article id="${id}" tabindex="-1">${image}<div>
    <small data-en="${groupEn}">${group}</small><h3 data-en="${titleEn}">${title}</h3>
    <span dir="ltr">${model}</span></div></article>`);
}

const language = document.querySelector('#language');
function changeLanguage(en) {
  document.documentElement.lang = en ? 'en' : 'fa';
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  for (const element of document.querySelectorAll('[data-en]')) {
    element.dataset.fa ??= element.textContent;
    element.textContent = en ? element.dataset.en : element.dataset.fa;
  }
  categories.setAttribute('aria-label', en ? 'Categories' : 'دسته‌بندی‌ها');
  document.dispatchEvent(new Event('languagechange'));
}
language.addEventListener('click', () => changeLanguage(document.documentElement.lang === 'fa'));
changeLanguage(new URLSearchParams(location.search).get('lang') === 'en');
