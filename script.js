// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// スクロールで要素をふわっと表示
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.profile-card, .diary-card, .gallery-item').forEach(el => {
  el.classList.add('fade-in-target');
  observer.observe(el);
});

// フェードインのCSS動的追加
const style = document.createElement('style');
style.textContent = `
  .fade-in-target { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .fade-in-target.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
