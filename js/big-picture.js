const COMMENTS_PER_PAGE = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImg = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentCountBlock = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButton = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const bodyElement = document.body;

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const imgElement = document.createElement('img');
  imgElement.classList.add('social__picture');
  imgElement.src = avatar;
  imgElement.alt = name;
  imgElement.width = 35;
  imgElement.height = 35;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentElement.append(imgElement, textElement);
  return commentElement;
};

const updateCommentCountText = () => {
  const totalCount = currentComments.length;
  commentCountBlock.innerHTML = `${shownCommentsCount} из <span class="comments-count">${totalCount}</span> комментариев`;
};

const updateLoaderButtonVisibility = () => {
  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderButton.classList.add('hidden');
  } else {
    commentsLoaderButton.classList.remove('hidden');
  }
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PAGE
  );
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsListElement.appendChild(fragment);
  shownCommentsCount += nextComments.length;

  updateCommentCountText();
  updateLoaderButtonVisibility();
};

const onCommentsLoaderClick = (evt) => {
  evt.preventDefault();
  renderNextComments();
};

const onDocumentKeyDown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCloseButtonClick = (evt) => {
  evt.preventDefault();
  closeBigPicture();
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');

  currentComments = [];
  shownCommentsCount = 0;

  document.removeEventListener('keydown', onDocumentKeyDown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderButton.removeEventListener('click', onCommentsLoaderClick);
}

const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImg.src = url;
  bigPictureImg.alt = description;
  likesCountElement.textContent = likes;
  captionElement.textContent = description;

  commentsListElement.innerHTML = '';
  currentComments = Array.isArray(comments) ? comments : [];
  shownCommentsCount = 0;

  commentCountBlock.classList.remove('hidden');
  commentsLoaderButton.classList.remove('hidden');

  renderNextComments();

  bigPictureElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeyDown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  commentsLoaderButton.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
