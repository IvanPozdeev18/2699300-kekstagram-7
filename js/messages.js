const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showMessage = (template, innerSelector, buttonSelector) => {
  const messageElement = template.cloneNode(true);
  // Сообщение должно быть выше окна формы (у него z-index: 2)
  messageElement.style.zIndex = '3';

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeyDown);
  }

  function onDocumentKeyDown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  messageElement.addEventListener('click', (evt) => {
    if (!evt.target.closest(innerSelector) || evt.target.closest(buttonSelector)) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onDocumentKeyDown);
  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplate, '.success__inner', '.success__button');

const showErrorMessage = () => showMessage(errorTemplate, '.error__inner', '.error__button');

const showLoadError = (message) => {
  const errorElement = document.createElement('div');
  errorElement.textContent = message;
  errorElement.style.position = 'fixed';
  errorElement.style.top = '0';
  errorElement.style.left = '0';
  errorElement.style.right = '0';
  errorElement.style.zIndex = '100';
  errorElement.style.padding = '15px';
  errorElement.style.textAlign = 'center';
  errorElement.style.color = '#ffffff';
  errorElement.style.backgroundColor = '#ff4e4e';
  document.body.append(errorElement);
};

export { showSuccessMessage, showErrorMessage, showLoadError };
