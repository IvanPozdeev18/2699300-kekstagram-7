import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]+$/i;

const uploadFormElement = document.querySelector('#upload-select-image');
const uploadFileInput = uploadFormElement.querySelector('#upload-file');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const uploadCancelButton = uploadFormElement.querySelector('.img-upload__cancel');
const hashtagsInput = uploadFormElement.querySelector('.text__hashtags');
const descriptionInput = uploadFormElement.querySelector('.text__description');
const submitButton = uploadFormElement.querySelector('.img-upload__submit');
const bodyElement = document.body;
const previewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewElements = uploadFormElement.querySelectorAll('.effects__preview');

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error-text',
});

let hashtagErrorMessage = '';

const parseHashtags = (value) =>
  value
    .trim()
    .split(/\s+/)
    .filter((tag) => tag.length > 0);

const validateHashtags = (value) => {
  const tags = parseHashtags(value);

  if (tags.length === 0) {
    hashtagErrorMessage = '';
    return true;
  }

  if (tags.length > MAX_HASHTAGS) {
    hashtagErrorMessage = `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`;
    return false;
  }

  const seenTags = new Set();

  for (const tag of tags) {
    if (!HASHTAG_REGEX.test(tag) || tag.length > MAX_HASHTAG_LENGTH) {
      hashtagErrorMessage = `Хэш-тег должен начинаться с #, содержать только буквы и числа и быть не длиннее ${MAX_HASHTAG_LENGTH} символов`;
      return false;
    }

    const normalizedTag = tag.toLowerCase();
    if (seenTags.has(normalizedTag)) {
      hashtagErrorMessage = 'Хэш-теги не должны повторяться';
      return false;
    }

    seenTags.add(normalizedTag);
  }

  hashtagErrorMessage = '';
  return true;
};

const getHashtagErrorMessage = () => hashtagErrorMessage;

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtags, getHashtagErrorMessage, 2, false);
pristine.addValidator(
  descriptionInput,
  validateDescription,
  `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`,
  2,
  false
);

const resetFormState = () => {
  uploadFormElement.reset();
  uploadFileInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
};

const onDocumentKeyDown = (evt) => {
  if (evt.key === 'Escape' && !document.querySelector('.error')) {
    evt.preventDefault();
    closeUploadForm();
  }
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();
  closeUploadForm();
};

const onTextFieldKeyDown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

function closeUploadForm() {
  uploadOverlayElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  resetFormState();

  document.removeEventListener('keydown', onDocumentKeyDown);
  uploadCancelButton.removeEventListener('click', onCancelButtonClick);
  hashtagsInput.removeEventListener('keydown', onTextFieldKeyDown);
  descriptionInput.removeEventListener('keydown', onTextFieldKeyDown);
}

const openUploadForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeyDown);
  uploadCancelButton.addEventListener('click', onCancelButtonClick);
  hashtagsInput.addEventListener('keydown', onTextFieldKeyDown);
  descriptionInput.addEventListener('keydown', onTextFieldKeyDown);
};

const showSelectedImage = (file) => {
  const imageUrl = URL.createObjectURL(file);

  previewImageElement.src = imageUrl;
  effectPreviewElements.forEach((element) => {
    element.style.backgroundImage = `url('${imageUrl}')`;
  });
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendData(new FormData(uploadFormElement))
    .then(() => {
      closeUploadForm();
      showSuccessMessage();
    })
    .catch(showErrorMessage)
    .finally(() => {
      submitButton.disabled = false;
    });
};

const initUploadForm = () => {
  initScale();
  initEffects();

  uploadFileInput.addEventListener('change', () => {
    const file = uploadFileInput.files[0];

    if (file) {
      showSelectedImage(file);
      openUploadForm();
    }
  });

  uploadFormElement.addEventListener('submit', onFormSubmit);
};

export { initUploadForm };
