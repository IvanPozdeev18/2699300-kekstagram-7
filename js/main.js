import { getData } from './api.js';
import { renderPictures } from './render.js';
import { initUploadForm } from './form.js';
import { showLoadError } from './messages.js';
import { initFilters } from './filters.js';

getData()
  .then((pictures) => {
    renderPictures(pictures);
    initFilters(pictures);
  })
  .catch(() => showLoadError('Не удалось загрузить фотографии. Обновите страницу'));

initUploadForm();
