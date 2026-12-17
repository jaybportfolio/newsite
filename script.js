const tabs = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');
const resumePreview = document.querySelector('.resume-page-preview iframe');
const resumeViewerFrame = document.querySelector('#resume-viewer iframe');

function loadResumeFrame(frame) {
  if (!frame.hasAttribute('src')) {
    frame.src = frame.dataset.src;
  }
}

function activateTab(targetId) {
  tabs.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });

  panels.forEach((panel) => {
    panel.classList.remove('active');
    if (panel.id === targetId) {
      void panel.offsetWidth;
      panel.classList.add('active');
    }
  });

  if (targetId === 'resume') {
    loadResumeFrame(resumePreview);
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => activateTab(tab.dataset.target));
});

// CTA buttons that jump to another tab
document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.jump));
});

// Category filter buttons in Designs tab
const filterBtns = document.querySelectorAll('.filter-btn');
const designCards = document.querySelectorAll('.design-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.filter;

    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    designCards.forEach((card) => {
      const matches = selected === 'all' || card.dataset.category === selected;
      card.classList.remove('fade-in');

      if (matches) {
        card.classList.remove('hidden');
        void card.offsetWidth;
        card.classList.add('fade-in');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Full-screen lightbox for design cards
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

designCards.forEach((card) => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const title = card.querySelector('h3').textContent;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = title;
    lightbox.classList.add('open');
  });
});

lightbox.addEventListener('click', (e) => {
  if (e.target !== lightboxImg) {
    lightbox.classList.remove('open');
  }
});

// Full-page resume viewer
const resumeViewer = document.getElementById('resume-viewer');
const openResumeBtn = document.querySelector('[data-open-resume]');
const closeResumeBtn = document.querySelector('.resume-viewer-close');

function openResumeViewer() {
  loadResumeFrame(resumeViewerFrame);
  resumeViewer.classList.add('open');
  resumeViewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('resume-viewer-open');
  closeResumeBtn.focus();
}

function closeResumeViewer() {
  resumeViewer.classList.remove('open');
  resumeViewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('resume-viewer-open');
  openResumeBtn.focus();
}

openResumeBtn.addEventListener('click', openResumeViewer);
closeResumeBtn.addEventListener('click', closeResumeViewer);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && resumeViewer.classList.contains('open')) {
    closeResumeViewer();
  }
});