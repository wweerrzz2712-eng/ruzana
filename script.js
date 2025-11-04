const animatedElements = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -60px 0px',
  }
);

animatedElements.forEach(el => observer.observe(el));

const heroButtons = document.querySelectorAll('.btn');
heroButtons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.classList.add('wiggle');
  });
  btn.addEventListener('animationend', () => {
    btn.classList.remove('wiggle');
  });
});
