import { renderPictures } from './render.js';
import { debounce } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

const getRandomPictures = (pictures) => {
  const shuffled = pictures.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, RANDOM_PICTURES_COUNT);
};

const getDiscussedPictures = (pictures) =>
  pictures.slice().sort((first, second) => second.comments.length - first.comments.length);

const filterFunctions = {
  'filter-default': (pictures) => pictures,
  'filter-random': getRandomPictures,
  'filter-discussed': getDiscussedPictures,
};

const initFilters = (pictures) => {
  filtersElement.classList.remove('img-filters--inactive');

  const rerenderPictures = debounce((filterId) => {
    renderPictures(filterFunctions[filterId](pictures));
  }, RERENDER_DELAY);

  filtersFormElement.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    filtersFormElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`).classList.remove(ACTIVE_BUTTON_CLASS);
    button.classList.add(ACTIVE_BUTTON_CLASS);
    rerenderPictures(button.id);
  });
};

export { initFilters };
