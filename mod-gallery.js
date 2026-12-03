const gallery = document.querySelector('.holo-gallery');
const controls = gallery.querySelector('.gallery-controls');
const subject = controls.querySelector('select');
const stage = gallery.querySelector('.gallery-stage');
const counter = controls.querySelector('output');
const slides = [...gallery.querySelectorAll('.door-comparison, .gallery-shot')];
for (const figure of document.querySelectorAll('.dev-note .entry-media')) {
  slides.push(figure.cloneNode(true));
}

function showSlide(index) {
  stage.replaceChildren(slides[index]);
  subject.selectedIndex = index;
  counter.textContent = (index + 1) + ' / ' + slides.length;
}

if (slides.length) {
  gallery.querySelector('.shot-grid')?.remove();
  subject.replaceChildren(...slides.map((slide, index) => {
    const title = slide.querySelector('h3')?.textContent || slide.querySelector('img').alt;
    return new Option((index + 1) + '. ' + title, String(index));
  }));
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-step]');
    if (button) showSlide((subject.selectedIndex + Number(button.dataset.step) + slides.length) % slides.length);
  });
  subject.addEventListener('change', () => showSlide(subject.selectedIndex));
  showSlide(0);
  controls.hidden = false;
}

function openLinkedUpdate() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches('.dev-note, .roadmap-stop > details')) return;
  const group = target.closest('.roadmap-group');
  if (group) group.open = true;
  target.open = true;
  target.scrollIntoView({block: 'start'});
}
openLinkedUpdate();
window.addEventListener('hashchange', openLinkedUpdate);
