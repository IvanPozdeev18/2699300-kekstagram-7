import { generatePictures } from './data.js';
import { renderPictures } from './render.js';
import { initUploadForm } from './form.js';

renderPictures(generatePictures());
initUploadForm();
