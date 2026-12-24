const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleValueInput = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

const setScale = (value) => {
  scaleValueInput.value = `${value}%`;
  previewImageElement.style.transform = `scale(${value / 100})`;
};

const getScale = () => parseInt(scaleValueInput.value, 10);

const onSmallerButtonClick = () => {
  setScale(Math.max(getScale() - SCALE_STEP, MIN_SCALE));
};

const onBiggerButtonClick = () => {
  setScale(Math.min(getScale() + SCALE_STEP, MAX_SCALE));
};

const resetScale = () => setScale(DEFAULT_SCALE);

const initScale = () => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
  resetScale();
};

export { initScale, resetScale };
