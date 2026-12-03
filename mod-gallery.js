const gallery = document.querySelector('.holo-gallery');
const controls = gallery.querySelector('.gallery-controls');
const subject = controls.querySelector('select');
const stage = gallery.querySelector('.gallery-stage');
const counter = controls.querySelector('output');
const groups = {
  holo: [gallery.querySelector('.door-comparison'), ...gallery.querySelectorAll('.gallery-shot')],
  tideborn: []
};
for (const note of document.querySelectorAll('.dev-note')) {
  const group = note.id === 'holographic-crafting' ? groups.holo : groups.tideborn;
  for (const figure of note.querySelectorAll('.entry-media')) {
    const slide = figure.cloneNode(true);
    const title = document.createElement('h3');
    title.textContent = note.querySelector('summary').textContent;
    slide.querySelector('figcaption').prepend(title);
    group.push(slide);
  }
}
gallery.querySelector('.shot-grid').remove();
const positions = {holo: 0, tideborn: 0};
let current = 'holo';
function showSlide() {
  const slides = groups[current];
  stage.replaceChildren(slides[positions[current]]);
  subject.selectedIndex = positions[current];
  counter.textContent = (positions[current] + 1) + ' / ' + slides.length;
}
function selectMod(mod) {
  current = mod;
  for (const button of controls.querySelectorAll('[data-mod]')) {
    button.setAttribute('aria-pressed', String(button.dataset.mod === mod));
  }
  subject.replaceChildren(...groups[mod].map((slide, index) => {
    const title = slide.querySelector('h3').textContent;
    return new Option((index + 1) + '. ' + title, String(index));
  }));
  showSlide();
}
controls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.mod) selectMod(button.dataset.mod);
  else {
    const total = groups[current].length;
    positions[current] = (positions[current] + Number(button.dataset.step) + total) % total;
    showSlide();
  }
});
subject.addEventListener('change', () => {
  positions[current] = subject.selectedIndex;
  showSlide();
});
selectMod('holo');
controls.hidden = false;
function openLinkedNote() {
  const note = document.getElementById(location.hash.slice(1));
  if (note?.matches('.dev-note')) note.open = true;
}
openLinkedNote();
window.addEventListener('hashchange', openLinkedNote);
