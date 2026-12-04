// public/website/js/script.js
(function () {
  // enable animation styles only when JS is running
  document.documentElement.classList.add('js');

  document.addEventListener('DOMContentLoaded', function () {
    var isMobile = function () { return window.innerWidth <= 900; };

    // ---- scroll progress bar ----
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);

    // ---- Mobile menu + Services dropdown ----
    var toggle = document.getElementById('menuToggle');
    var nav = document.getElementById('mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var parent = a.parentElement;
          if (isMobile() && parent.classList.contains('has-dropdown') && a.classList.contains('nav-link')) {
            e.preventDefault();
            parent.classList.toggle('open');
            return;
          }
          nav.classList.remove('open');
        });
      });
    }

    // ---- HERO SLIDER (3 slides) ----
    var slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 1) {
      var idx = 0;
      var cur = document.getElementById('heroCur');
      var line = document.querySelector('.hero-pag .line i');
      var hero = document.getElementById('home');

      var runLine = function () {
        if (!line) return;
        line.classList.remove('run');
        void line.offsetWidth;            // restart CSS animation
        line.classList.add('run');
      };
      var show = function (n) {
        slides[idx].classList.remove('active');
        slides[idx].setAttribute('aria-hidden', 'true');
        idx = (n + slides.length) % slides.length;
        slides[idx].classList.add('active');
        slides[idx].setAttribute('aria-hidden', 'false');
        if (cur) cur.textContent = '0' + (idx + 1);
        runLine();
      };

      // auto-advance when the progress line finishes (pauses on hover via CSS)
      if (line) line.addEventListener('animationend', function () { show(idx + 1); });

      var prev = document.querySelector('.hero-prev');
      var next = document.querySelector('.hero-next');
      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });

      // touch swipe
      var sx = null;
      if (hero) {
        hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
        hero.addEventListener('touchend', function (e) {
          if (sx === null) return;
          var dx = e.changedTouches[0].clientX - sx;
          if (Math.abs(dx) > 50) show(dx < 0 ? idx + 1 : idx - 1);
          sx = null;
        }, { passive: true });
      }

      // fallback autoplay if CSS animations are disabled (reduced motion)
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(function () { show(idx + 1); }, 7000);
      }
      runLine();
    }

    // ---- Header shadow + progress + active nav ----
    var header = document.getElementById('siteHeader');
    var links = document.querySelectorAll('.main-nav .nav-link');
    var sections = [];
    links.forEach(function (l) {
      var parts = l.getAttribute('href').split('#');
      var el = parts[1] && document.getElementById(parts[1]);
      if (el) sections.push({ link: l, el: el });
    });
    function onScroll() {
      var y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 10);
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      var current = null, pos = y + 170;
      sections.forEach(function (s) { if (s.el.offsetTop <= pos) current = s; });
      if (current) {
        links.forEach(function (l) { l.classList.remove('active'); });
        current.link.classList.add('active');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Counters ----
    function animate(el) {
      var target = parseInt(el.dataset.count, 10);
      var suffix = el.dataset.suffix || '';
      var comma = el.dataset.comma;
      var start = null, dur = 1700;
      function step(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / dur, 1);
        var v = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = (comma ? v.toLocaleString('en-IN') : v) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    // ---- Fade-up / reveal animations ----
    var targets = document.querySelectorAll('.fade-up,.fade-left,.fade-right,.zoom-in');
    var counters = document.querySelectorAll('[data-count]');

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
      targets.forEach(function (t) { io.observe(t); });

      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { animate(e.target); co.unobserve(e.target); }
        });
      }, { threshold: .5 });
      counters.forEach(function (c) { co.observe(c); });
    } else {
      targets.forEach(function (t) { t.classList.add('in'); });
    }

    // Feedback carousel runs on pure CSS (.tm-track) — no JS needed.
  });
})();

document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {

        const isOpen = nav.classList.toggle("active");

        toggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".asap-header .has-dropdown > .nav-link")
        .forEach(function (link) {

            link.addEventListener("click", function (e) {

                if (window.innerWidth <= 991) {
                    e.preventDefault();

                    const parent = this.parentElement;
                    parent.classList.toggle("open");
                }

            });

        });

    document.querySelectorAll("#mainNav a:not(.has-dropdown > .nav-link)")
        .forEach(function (link) {

            link.addEventListener("click", function () {
                nav.classList.remove("active");
                toggle.setAttribute("aria-expanded", "false");
            });

        });

});


const drawer = document.getElementById("sideDrawer");
const overlay = document.getElementById("drawerOverlay");
const openBtn = document.getElementById("drawerOpen");
const closeBtn = document.getElementById("drawerClose");

function openDrawer() {
    drawer.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("drawer-locked");

    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("drawer-locked");

    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
}

openBtn.addEventListener("click", openDrawer);
closeBtn.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeDrawer();
    }
});

// Services Dropdown
const servicesToggle = document.getElementById("servicesToggle");

servicesToggle.addEventListener("click", function() {
    const parent = this.closest(".drawer-dropdown");
    const isOpen = parent.classList.toggle("open");

    this.setAttribute("aria-expanded", isOpen);
});

// Close drawer after navigation
drawer.querySelectorAll(
    'a:not(.drawer-cta)'
).forEach(function(link) {
    link.addEventListener("click", closeDrawer);
});
