// Initialize AOS, loader, navbar behavior, counters, sliders, back-to-top, dark mode, and basic form validation
document.addEventListener('DOMContentLoaded', function () {
  const loader = document.getElementById('loader');
  if (loader) {
    window.setTimeout(() => loader.classList.add('hidden'), 800);
  }

  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
    });
  }

  const navbar = document.querySelector('.custom-navbar');
  const toggleNavbarScrolled = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  toggleNavbarScrolled();
  window.addEventListener('scroll', toggleNavbarScrolled);

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const toggleBackToTop = () => {
      if (window.scrollY > 200) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    };
    toggleBackToTop();
    window.addEventListener('scroll', toggleBackToTop);
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const counterElements = document.querySelectorAll('[data-counter-target]');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-counter-target'), 10);
    const duration = 1600;
    let start = null;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const value = Math.min(Math.floor((progress / duration) * target), target);
      el.textContent = value.toLocaleString();
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  if (counterElements.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );

    counterElements.forEach((el) => observer.observe(el));
  }

  $('.testimonial-slider').each(function () {
    const $slides = $(this).find('.testimonial-slide');
    let current = 0;
    if ($slides.length <= 1) return;

    $slides.hide().eq(0).show();
    setInterval(() => {
      $slides.eq(current).fadeOut(350);
      current = (current + 1) % $slides.length;
      $slides.eq(current).fadeIn(350);
    }, 4500);
  });

  $('.gallery-item[data-lightbox-src]').on('click', function () {
    const src = $(this).data('lightbox-src');
    const lightboxId = 'galleryLightbox';
    let $modal = $('#' + lightboxId);
    if (!$modal.length) {
      $modal = $(`
        <div class="modal fade" id="${lightboxId}" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content bg-dark border-0">
              <button type="button" class="btn-close btn-close-white ms-auto me-2 mt-2" data-bs-dismiss="modal" aria-label="Close"></button>
              <div class="modal-body p-0">
                <img src="" alt="Gallery" class="w-100" />
              </div>
            </div>
          </div>
        </div>
      `);
      document.body.appendChild($modal[0]);
    }
    $modal.find('img').attr('src', src);
    const bsModal = new bootstrap.Modal($modal[0]);
    bsModal.show();
  });

  const appointmentButtons = document.querySelectorAll('[data-open-appointment]');
  if (appointmentButtons.length) {
    let appointmentModalEl = document.getElementById('appointmentModal');
    if (!appointmentModalEl) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = `
        <div class="modal fade appointment-modal" id="appointmentModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Book Appointment</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body">
                <form class="row g-3" id="appointmentForm">
                  <div class="col-md-6">
                    <label class="form-label">Full Name</label>
                    <input type="text" class="form-control" required />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" required />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Phone</label>
                    <input type="tel" class="form-control" required />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Department</label>
                    <select class="form-select" required>
                      <option value="">Choose...</option>
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>Pediatrics</option>
                      <option>Radiology</option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Preferred Date</label>
                    <input type="date" class="form-control" required />
                  </div>
                  <div class="col-12">
                    <label class="form-label">Notes</label>
                    <textarea class="form-control" rows="3"></textarea>
                  </div>
                  <div class="col-12">
                    <button type="submit" class="btn btn-primary w-100">Submit Request</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(wrapper.firstElementChild);
      appointmentModalEl = document.getElementById('appointmentModal');
    }

    const appointmentModal = new bootstrap.Modal(appointmentModalEl);
    appointmentButtons.forEach((btn) =>
      btn.addEventListener('click', () => {
        appointmentModal.show();
      }),
    );
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const requiredFields = contactForm.querySelectorAll('[required]');
      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add('is-invalid');
          valid = false;
        } else {
          field.classList.remove('is-invalid');
        }
      });
      if (valid) {
        alert('Thank you for contacting MedCare Hospital. We will get back to you shortly.');
        contactForm.reset();
      }
    });
  }

  const darkModeToggle = document.getElementById('darkModeToggle');
  const storedTheme = window.localStorage.getItem('medcare-theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      window.localStorage.setItem('medcare-theme', theme);
    });
  }

  const branchMapEl = document.getElementById('branchesMap');
  if (branchMapEl && window.google && window.google.maps) {
    const branches = [
      {
        name: 'Central Hospital',
        position: { lat: 40.7128, lng: -74.006 },
      },
      {
        name: 'Westside Clinic',
        position: { lat: 40.732, lng: -74.04 },
      },
    ];
    const map = new google.maps.Map(branchMapEl, {
      center: branches[0].position,
      zoom: 12,
    });
    branches.forEach((branch) => {
      new google.maps.Marker({
        position: branch.position,
        map,
        title: branch.name,
      });
    });
  }
});

