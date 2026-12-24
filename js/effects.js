const DEFAULT_EFFECT = 'none';

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const previewImageElement = document.querySelector('.img-upload__preview img');
const effectsListElement = document.querySelector('.effects__list');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectValueInput = document.querySelector('.effect-level__value');

let currentEffect = DEFAULT_EFFECT;

const onSliderUpdate = () => {
  if (currentEffect === DEFAULT_EFFECT) {
    return;
  }

  const { filter, unit } = EFFECTS[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());

  effectValueInput.value = value;
  previewImageElement.style.filter = `${filter}(${value}${unit})`;
};

const setEffect = (effect) => {
  currentEffect = effect;

  if (effect === DEFAULT_EFFECT) {
    sliderContainerElement.classList.add('hidden');
    previewImageElement.style.filter = '';
    effectValueInput.value = '';
    return;
  }

  const { min, max, step } = EFFECTS[effect];
  sliderContainerElement.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: { min, max },
    step,
    start: max,
  });
};

const onEffectChange = (evt) => {
  setEffect(evt.target.value);
};

const resetEffects = () => setEffect(DEFAULT_EFFECT);

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
    connect: 'lower',
    format: {
      to: (value) => String(Number(value.toFixed(1))),
      from: (value) => Number(value),
    },
  });

  sliderElement.noUiSlider.on('update', onSliderUpdate);
  effectsListElement.addEventListener('change', onEffectChange);
  resetEffects();
};

export { initEffects, resetEffects };
