const dialog = document.querySelector('#project-dialog');
const title = dialog.querySelector('#dialog-title');
const content = dialog.querySelector('.sheet-content');
const actions = dialog.querySelector('.links');

// The card and its overview share the same title and external destinations.
for (const card of document.querySelectorAll('.projects article')) {
  const button = card.querySelector('.overview');
  button.hidden = false;
  button.addEventListener('click', () => {
    title.textContent = card.querySelector('h3').textContent;
    content.replaceChildren(card.querySelector('template').content.cloneNode(true));
    const links = Array.from(card.querySelectorAll('.links a'), link => link.cloneNode(true));
    actions.replaceChildren(...links);
    dialog.showModal();
    content.scrollTop = 0;
  });
}

// The sheet fills the dialog, so only backdrop clicks target the dialog itself.
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
