import { getData } from './api.js';
import { renderPictures } from './render.js';
import { initUploadForm } from './form.js';
import { showLoadError } from './messages.js';

getData()
  .then(renderPictures)
  .catch(() => showLoadError('Не удалось загрузить фотографии. Обновите страницу'));

initUploadForm();
