// Simple interactions: open product modal with data from the card
function openModal(card){
  const img = card.querySelector('img');
  const title = img.getAttribute('data-name') || 'المنتج';
  const src = img.getAttribute('data-image') || img.src;
  const specs = card.querySelector('.specs')?.innerText || '';
  
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalImg').src = src;
  document.getElementById('modalSpecs').innerText = specs;
  
  const modalBg = document.getElementById('modalBg');
  modalBg.style.display = 'grid';
  
  // Add animation class
  setTimeout(() => {
    modalBg.classList.add('active');
  }, 10);
}

function closeModal(e) {
  if (e && e.target && e.target.id !== 'modalBg') return;
  
  const modalBg = document.getElementById('modalBg');
  modalBg.classList.remove('active');
  
  setTimeout(() => {
    modalBg.style.display = 'none';
  }, 300);
}

function copyPhone(n) {
  navigator.clipboard?.writeText(n).then(() => {
    showNotification('تم نسخ الرقم: ' + n);
  }).catch(() => {
    prompt('انسخ الرقم يدوياً', n);
  });
}

function contactNow() {
  const n = '01022669702';
  window.location.href = 'tel:' + n;
}

// إزالة وظيفة addToCart واستبدالها بالتواصل المباشر
function addToCart(name) {
  // تم إزالة وظيفة الحجز واستبدالها بالتواصل المباشر
  contactNow();
}

function copySpec() {
  const text = document.getElementById('modalSpecs').innerText;
  navigator.clipboard?.writeText(text).then(() => {
    showNotification('تم نسخ المواصفات');
  }).catch(() => {
    prompt('انسخ النص', text);
  });
}

function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.innerText = message;
  notification.style.position = 'fixed';
  notification.style.bottom = '20px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.backgroundColor = 'var(--panel)';
  notification.style.color = 'var(--text-primary)';
  notification.style.padding = '12px 20px';
  notification.style.borderRadius = '8px';
  notification.style.boxShadow = 'var(--neon)';
  notification.style.zIndex = '1000';
  notification.style.opacity = '0';
  notification.style.transition = 'opacity 0.3s ease';
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.opacity = '1';
  }, 10);
  
  // Animate out and remove
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  // Replace placeholder hero image with a subtle gradient if not provided
  const hero = document.querySelector('.hero-image');
  if (!hero.src || hero.src.includes('IMAGE_URL_HERO')) {
    hero.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0%" stop-color="#ff6a00"/><stop offset="100%" stop-color="#ff8a33"/></linearGradient></defs><rect width="100%" height="100%" fill="black"/><g fill="white" font-family="Cairo, Arial"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="34">Adams Light Vehicles</text></g></svg>`);
  }

  // Add scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.card, .section-title, .contact').forEach(el => {
    observer.observe(el);
  });

  // Add keyboard event for modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
});