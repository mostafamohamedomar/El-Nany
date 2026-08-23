const galleryImages = [
  'img/1.jpg',
  'img/2.jpg',
  'img/3.jpg',
  'img/4.jpg',
  'img/5.jpg',
  'img/6.jpg',
  'img/7.jpg',
  'img/8.jpg',
  'img/9.jpg',
  'img/10.jpg',
  'img/11.jpg',
  'img/12.jpg',
  'img/13.jpg',
  'img/14.jpg',
  'img/15.jpg',
  'img/16.jpg'
];

const videoItems = [
  {
    src: 'vedio/WhatsApp Video 2026-08-18 at 6.14.51 PM.mp4',
    title: 'استكشاف بحيرات الملح الساحرة',
    duration: '02:42'
  },
  {
    src: 'vedio/WhatsApp Video 2026-08-18 at 6.14.52 PM.mp4',
    title: 'مناظر طبيعية وأجواء الصحراء',
    duration: '01:56'
  },
  {
    src: 'vedio/WhatsApp Video 2026-08-18 at 6.14.53 PM.mp4',
    title: 'اروع اجواء طبيعيه للبحر المتوسط',
    duration: '03:15'
  },
  {
    src: 'vedio/WhatsApp Video 2026-08-18 at 6.14.51 PM (1).mp4',
    title: ' عين البحر الطبيعية ',
    duration: '02:18'
  }
];

const galleryContainer = document.querySelector('[data-gallery]');
const videoGrid = document.querySelector('[data-video-grid]');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const yearEl = document.getElementById('year');
const contactForm = document.getElementById('contactForm');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const renderGallery = () => {
  if (!galleryContainer) return;

  galleryContainer.innerHTML = galleryImages
    .map(
      (image, index) => `
        <button class="gallery-item" type="button" data-index="${index}" aria-label="فتح صورة ${index + 1}">
          <img src="${image}" alt="معرض صور سيوة ${index + 1}" />
        </button>
      `
    )
    .join('');

  const galleryItems = galleryContainer.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-arrow.prev');
  const nextBtn = document.querySelector('.lightbox-arrow.next');

  let currentIndex = 0;

  const openLightbox = (index) => {
    currentIndex = index;
    lightboxImage.src = galleryImages[currentIndex];
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const showNext = () => {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    lightboxImage.src = galleryImages[currentIndex];
  };

  const showPrev = () => {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentIndex];
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      openLightbox(Number(item.dataset.index));
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'Escape') {
      closeLightbox();
    }

    if (event.key === 'ArrowRight') {
      showNext();
    }

    if (event.key === 'ArrowLeft') {
      showPrev();
    }
  });
};

const renderVideos = () => {
  if (!videoGrid) return;

  videoGrid.innerHTML = videoItems
    .map(
      (video, index) => `
        <article class="video-card">
          <div class="video-frame">
            <video src="${video.src}" preload="metadata" playsinline muted></video>
            <div class="video-overlay"></div>
            <button class="video-play" type="button" aria-label="تشغيل الفيديو ${index + 1}">
              <i class="fa-solid fa-play"></i>
            </button>
          </div>
          <div class="video-body">
            <h3>${video.title}</h3>
            <div class="video-meta">
              <span>Siwa Oasis</span>
              <span>${video.duration}</span>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  const cards = document.querySelectorAll('.video-card');

  cards.forEach((card) => {
    const video = card.querySelector('video');
    const playButton = card.querySelector('.video-play');

    playButton.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        playButton.innerHTML = '<i class="fa-solid fa-pause"></i>';
      } else {
        video.pause();
        playButton.innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    });

    video.addEventListener('ended', () => {
      playButton.innerHTML = '<i class="fa-solid fa-play"></i>';
    });
  });
};

const setupNav = () => {
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.querySelectorAll('span').forEach((line, index) => {
      if (isOpen) {
        if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (index === 1) line.style.opacity = '0';
        if (index === 2) line.style.transform = 'rotate(-45deg) translate(7px, -7px)';
      } else {
        line.style.transform = 'none';
        line.style.opacity = '1';
      }
    });
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelectorAll('span').forEach((line) => {
        line.style.transform = 'none';
        line.style.opacity = '1';
      });
    });
  });
};

const setupContactForm = () => {
  if (!contactForm) return;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const phone = (formData.get('phone') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    const subject = encodeURIComponent(`رسالة جديدة من ${name}`);
    const body = encodeURIComponent(
      `الاسم: ${name}\nالبريد الإلكتروني: ${email}\nرقم الهاتف: ${phone}\n\nالرسالة:\n${message}`
    );

    const mailtoLink = `mailto:hamoelnany011@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    contactForm.reset();
  });
};

renderGallery();
renderVideos();
setupNav();
setupContactForm();
