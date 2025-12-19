
    document.addEventListener('DOMContentLoaded', function () {
      const ctaButtons = document.querySelectorAll('.cta-button');

      // Ripple effect
      ctaButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
          const rect = e.target.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const ripples = document.createElement('span');
          ripples.classList.add('ripple');
          ripples.style.left = x + 'px';
          ripples.style.top = y + 'px';
          this.appendChild(ripples);
          setTimeout(() => ripples.remove(), 600);
        });
      });

      // Scroll reveal
      const reveals = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      reveals.forEach((el, i) => {
        el.style.transitionDelay = (i * 0.15) + "s";
        observer.observe(el);
      });

      // Scroll to top
      const scrollBtn = document.getElementById("scrollTopBtn");
      window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "flex" : "none";
      });
      scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    });
 