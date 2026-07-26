// =========================================================
// Royle للأثاث — تفاعلات الموقع
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* 1) إغلاق قائمة الموبايل بعد الضغط على أي رابط */
  const navToggle = document.getElementById('nav-toggle');
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  /* 2) ظل خفيف على الهيدر عند التمرير */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 3) تفعيل رابط القسم الحالي */
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.main-nav a[href="#${id}"]:not(.nav-cta)`);
      if (!link) return;
      if (entry.isIntersecting) {
        document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('is-active'));
        link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => observer.observe(s));

  /* 4) لايت بوكس لعرض صور المنتجات بالحجم الكامل */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-full');
      const alt = card.querySelector('img').getAttribute('alt');
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* 5) التحقق من فورم الطلب وعرض رسالة تأكيد */
  const form = document.getElementById('enquiry-form');
  const successMsg = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'جارِ الإرسال...';

      // استبدل الجزء ده بربط فعلي مع سيرفر أو واتساب/إيميل لاحقاً
      setTimeout(() => {
        successMsg.hidden = false;
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'إرسال الطلب';
        setTimeout(() => { successMsg.hidden = true; }, 6000);
      }, 700);
    });
  }

});