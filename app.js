(() => {
  'use strict';
  const motionButton = document.getElementById('motion-toggle');
  motionButton.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    motionButton.setAttribute('aria-pressed', String(paused));
    motionButton.innerHTML = paused ? 'Resume motion <span aria-hidden="true">▷</span>' : 'Pause motion <span aria-hidden="true">Ⅱ</span>';
  });
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const closeMenu = () => {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  };
  menuButton.addEventListener('click', () => {
    const opening = mobileNav.hidden;
    mobileNav.hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => {
    if (!mobileNav.hidden && !e.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); }
  });
  const projects = [...document.querySelectorAll('.project')];
  const filters = [...document.querySelectorAll('.filter')];
  const workCount = document.getElementById('work-count');
  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    projects.forEach(project => { project.hidden = category !== 'all' && project.dataset.category !== category; });
    const count = projects.filter(project => !project.hidden).length;
    workCount.textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
  }));
  const dialog = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-image');
  const title = document.getElementById('lightbox-title');
  const position = document.getElementById('lightbox-position');
  let visibleProjects = [];
  let currentIndex = 0;
  let trigger;
  let priorOverflow = '';
  const updatePreview = () => {
    const project = visibleProjects[currentIndex];
    const source = project.querySelector('img');
    image.src = source.getAttribute('src');
    image.alt = source.alt;
    title.textContent = project.querySelector('.project-open').dataset.title;
    position.textContent = `${currentIndex + 1} / ${visibleProjects.length}`;
  };
  const stepPreview = direction => {
    currentIndex = (currentIndex + direction + visibleProjects.length) % visibleProjects.length;
    updatePreview();
  };
  projects.forEach(project => project.querySelector('.project-open').addEventListener('click', e => {
    trigger = e.currentTarget;
    visibleProjects = projects.filter(item => !item.hidden);
    currentIndex = visibleProjects.indexOf(project);
    updatePreview();
    priorOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }));
  document.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.style.overflow = priorOverflow;
    trigger?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', e => {
    const rect = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
  });
  document.getElementById('lightbox-prev').addEventListener('click', () => stepPreview(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => stepPreview(1));
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepPreview(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepPreview(-1); }
  });
})();
