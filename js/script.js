// back to top button js starts here
var $backToTop = $(".back_to_top");
$backToTop.hide();

$(window).on("scroll", function () {
  if ($(this).scrollTop() > 400) {
    $backToTop.fadeIn();
  } else {
    $backToTop.fadeOut();
  }
});

$backToTop.on("click", function (e) {
  $("html, body").animate({ scrollTop: 0 }, 400);
});
// back to top button js ends here

// product page product section js starts here
const PRODUCTS = [
  {
    id: "all-products",
    name: "All Products Combo",
    category: "combo",
    rating: 5,
    reviews: "6 reviews",
    image: "images/pp_all_products.png",
  },
  {
    id: "box",
    name: "Eco Kraft Box",
    category: "box",
    rating: 5,
    reviews: "4 reviews",
    image: "images/pp_Box.png",
  },
  {
    id: "brown-kraft-pouch",
    name: "Brown Kraft Paper Pouch",
    category: "pouch",
    rating: 5,
    reviews: "3 reviews",
    image: "images/pp_Brown _Kraft_Paper_Pouch.png",
  },
  {
    id: "clamshell-box",
    name: "Clamshell Container",
    category: "container",
    rating: 4,
    reviews: "2 reviews",
    image: "images/pp_Clamshell_Box.png",
  },
  {
    id: "coffee-cups",
    name: "Biodegradable Coffee Cups",
    category: "glass",
    rating: 5,
    reviews: "7 reviews",
    image: "images/pp_coffee_cups.png",
  },
  {
    id: "cold-drink-cups",
    name: "Cold Drink Cups",
    category: "glass",
    rating: 5,
    reviews: "5 reviews",
    image: "images/pp_Cold_Drink_Cups.png",
  },
  {
    id: "cotton-bags",
    name: "Cotton Carry Bags",
    category: "bag",
    rating: 5,
    reviews: "4 reviews",
    image: "images/pp_Cotton _Bags.png",
  },
  {
    id: "cotton-envelope-pouch",
    name: "Cotton Envelope Pouch",
    category: "bag",
    rating: 4,
    reviews: "2 reviews",
    image: "images/pp_Cotton_Envelope_Pouch.png",
  },
  {
    id: "cup-bag",
    name: "Eco Cup Carry Bag",
    category: "bag",
    rating: 5,
    reviews: "3 reviews",
    image: "images/pp_Cup_Bag.png",
  },
  {
    id: "cups",
    name: "Compostable Cups",
    category: "glass",
    rating: 4,
    reviews: "2 reviews",
    image: "images/pp_Cups.png",
  },
  {
    id: "food-container",
    name: "Food Container Pack",
    category: "combo",
    rating: 5,
    reviews: "5 reviews",
    image: "images/pp_Food_Container.png",
  },
  {
    id: "food-packaging",
    name: "Food Packaging Set",
    category: "combo",
    rating: 5,
    reviews: "4 reviews",
    image: "images/pp_Food_Packaging.png",
  },
  {
    id: "gift-packaging",
    name: "Eco Gift Packaging",
    category: "combo",
    rating: 4,
    reviews: "3 reviews",
    image: "images/pp_Gift_Packaging.png",
  },
  {
    id: "glasses",
    name: "Biodegradable Glasses",
    category: "glass",
    rating: 5,
    reviews: "6 reviews",
    image: "images/pp_Glasses.png",
  },
  {
    id: "high-height-boxes",
    name: "Tall Rectangle Boxes",
    category: "box",
    rating: 4,
    reviews: "2 reviews",
    image: "images/pp_heigh_height_rectangle_boxes.png",
  },
  {
    id: "lunch-box",
    name: "Eco Lunch Box",
    category: "container",
    rating: 5,
    reviews: "5 reviews",
    image: "images/pp_Lunch_Box.png",
  },
  {
    id: "small-height-boxes",
    name: "Compact Rectangle Boxes",
    category: "box",
    rating: 4,
    reviews: "1 review",
    image: "images/pp_small_height_rectangle_boxes.png",
  },
  {
    id: "square-bottom-bags",
    name: "Square Bottom Paper Pouch",
    category: "pouch",
    rating: 5,
    reviews: "3 reviews",
    image: "images/pp_Square_Bottom_Paper_Bags.png",
  },
  {
    id: "takeaway-containers",
    name: "Takeaway Containers",
    category: "container",
    rating: 5,
    reviews: "4 reviews",
    image: "images/pp_Takeaway_Containers.png",
  },
  {
    id: "textile-products",
    name: "Textile Carry Bags",
    category: "bag",
    rating: 5,
    reviews: "3 reviews",
    image: "images/pp_Textile_Products.png",
  },
];

const state = {
  activeTab: "all",
  currentIndex: 0,
};

const tabButtons = document.querySelectorAll(".tab-btn");
const trackEl = document.getElementById("carouselTrack");
const viewportEl = document.getElementById("carouselViewport");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsEl = document.getElementById("carouselDots");

function getTabProducts(tabKey) {
  if (tabKey === "all") return PRODUCTS;
  return PRODUCTS.filter((item) => item.category === tabKey);
}

function getVisibleCount() {
  const w = window.innerWidth;
  if (w <= 400) return 1;
  if (w <= 700) return 2;
  return 4;
}

function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    const filled = i <= rating;
    html += filled
      ? `<svg class="star-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
      : `<svg class="star-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  }
  return html;
}

function renderProducts(animate = false) {
  const products = getTabProducts(state.activeTab);
  trackEl.setAttribute("aria-labelledby", `btn-${state.activeTab}`);

  trackEl.innerHTML = products
    .map(
      (item) => `
      <article class="product-card" data-id="${item.id}">
        <div class="product-image-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <h3 class="product-title">${item.name}</h3>
          <div class="product-rating" aria-label="${item.rating} out of 5 stars, ${item.reviews}">
            <span class="stars">${renderStars(item.rating)}</span>
            <span>${item.reviews}</span>
          </div>
        </div>
      </article>
    `,
    )
    .join("");

  if (animate) {
    trackEl.classList.remove("fade-in");
    void trackEl.offsetWidth;
    trackEl.classList.add("fade-in");
  }

  updateCarouselPosition();
}

function renderDots(maxIndex) {
  const totalSteps = maxIndex + 1;
  dotsEl.innerHTML = "";
  for (let i = 0; i < totalSteps; i++) {
    const dot = document.createElement("button");
    dot.className = "dot-btn" + (i === state.currentIndex ? " active" : "");
    dot.setAttribute("aria-label", `Slide ${i + 1} of ${totalSteps}`);
    dot.addEventListener("click", () => {
      state.currentIndex = i;
      updateCarouselPosition();
    });
    dotsEl.appendChild(dot);
  }
}

function updateCarouselPosition() {
  const products = getTabProducts(state.activeTab);
  const visible = getVisibleCount();
  const maxIndex = Math.max(0, products.length - visible);

  if (state.currentIndex > maxIndex) {
    state.currentIndex = maxIndex;
  }

  const firstCard = trackEl.querySelector(".product-card");
  if (firstCard) {
    const style = window.getComputedStyle(trackEl);
    const gap = parseFloat(style.columnGap || style.gap || 0);
    const cardWidth = firstCard.getBoundingClientRect().width;
    const offset = state.currentIndex * (cardWidth + gap);
    trackEl.style.transform = `translateX(-${offset}px)`;
  } else {
    trackEl.style.transform = "translateX(0px)";
  }

  prevBtn.disabled = state.currentIndex <= 0;
  nextBtn.disabled = state.currentIndex >= maxIndex;
  renderDots(maxIndex);
}

function switchTab(tabKey) {
  if (state.activeTab === tabKey) return;
  state.activeTab = tabKey;
  state.currentIndex = 0;

  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === tabKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  renderProducts(true);
}

if (trackEl && viewportEl && prevBtn && nextBtn && dotsEl) {
  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        const next = tabButtons[(idx + 1) % tabButtons.length];
        next.focus();
        switchTab(next.dataset.tab);
      } else if (e.key === "ArrowLeft") {
        const prev =
          tabButtons[(idx - 1 + tabButtons.length) % tabButtons.length];
        prev.focus();
        switchTab(prev.dataset.tab);
      }
    });
  });

  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      updateCarouselPosition();
    }
  });

  nextBtn.addEventListener("click", () => {
    const products = getTabProducts(state.activeTab);
    const maxIndex = Math.max(0, products.length - getVisibleCount());
    if (state.currentIndex < maxIndex) {
      state.currentIndex += 1;
      updateCarouselPosition();
    }
  });

  let touchStartX = 0;
  viewportEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  viewportEl.addEventListener(
    "touchend",
    (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      const products = getTabProducts(state.activeTab);
      const maxIndex = Math.max(0, products.length - getVisibleCount());
      if (diff > 40 && state.currentIndex < maxIndex) {
        state.currentIndex += 1;
        updateCarouselPosition();
      } else if (diff < -40 && state.currentIndex > 0) {
        state.currentIndex -= 1;
        updateCarouselPosition();
      }
    },
    { passive: true },
  );

  window.addEventListener("resize", updateCarouselPosition);

  renderProducts(false);
}

// product page product section js ends here

// company page process section js starts here
(function () {
  'use strict';

  var timeline = document.getElementById('timeline');
  var svg      = document.getElementById('timelineLines');
  if (!timeline || !svg) return;

  var steps  = Array.prototype.slice.call(timeline.querySelectorAll('.step'));
  var NS     = 'http://www.w3.org/2000/svg';
  var GAP    = 6;
  var MOBILE = '(max-width: 560px)';

  function circleInfo(step) {
    var circle = step.querySelector('.step__circle');
    var tl = timeline.getBoundingClientRect();
    var c  = circle.getBoundingClientRect();
    var t  = getComputedStyle(step).transform;
    var ty = (t && t !== 'none') ? new DOMMatrix(t).m42 : 0;
    return {
      x: c.left - tl.left + c.width / 2,
      y: c.top  - tl.top  + c.height / 2 - ty,
      r: circle.offsetWidth / 2
    };
  }

  function makePath(a, b, vertical) {
    var sx, sy, ex, ey, c1x, c1y, c2x, c2y;

    if (vertical) {
      sx = a.x;  sy = a.y + a.r + GAP;
      ex = b.x;  ey = b.y - b.r - GAP;
      var h = (ey - sy) * 0.55;
      c1x = sx; c1y = sy + h;
      c2x = ex; c2y = ey - h;
    } else {
      var dx = b.x - a.x, dy = b.y - a.y;
      var len = Math.sqrt(dx * dx + dy * dy);
      var ux = dx / len, uy = dy / len;
      sx = a.x + ux * (a.r + GAP);  sy = a.y + uy * (a.r + GAP);
      ex = b.x - ux * (b.r + GAP);  ey = b.y - uy * (b.r + GAP);
      var k = (ex - sx) * 0.5;
      c1x = sx + k; c1y = sy;
      c2x = ex - k; c2y = ey;
    }

    return 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
           ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) +
           ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) +
           ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
  }

  function drawLines() {
    var vertical = window.matchMedia(MOBILE).matches;
    var w = timeline.offsetWidth, h = timeline.offsetHeight;

    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var info = steps.map(circleInfo);
    for (var i = 0; i < info.length - 1; i++) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', makePath(info[i], info[i + 1], vertical));
      svg.appendChild(p);
    }
  }

  var raf;
  function schedule() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(drawLines);
  }

  drawLines();
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(timeline);
  steps.forEach(function (s) {
    var img = s.querySelector('img');
    if (img && !img.complete) img.addEventListener('load', schedule);
  });

  var active = -1, timer = null, paused = false;

  function setActive(i) {
    steps.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
    active = i;
  }

  function startCycle() {
    if (timer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setActive(0);
    timer = setInterval(function () {
      if (!paused) setActive((active + 1) % steps.length);
    }, 2600);
  }

  function reveal() {
    steps.forEach(function (s, i) {
      setTimeout(function () { s.classList.add('is-visible'); }, i * 160);
    });
    setTimeout(startCycle, steps.length * 160 + 500);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); reveal(); }
    }, { threshold: 0.2 });
    io.observe(timeline);
  } else {
    reveal();
  }

  steps.forEach(function (s, i) {
    s.addEventListener('mouseenter', function () { paused = true;  setActive(i); });
    s.addEventListener('mouseleave', function () { paused = false; });
    s.addEventListener('focus',      function () { paused = true;  setActive(i); });
    s.addEventListener('blur',       function () { paused = false; });
    s.addEventListener('click',      function () { setActive(i); });
  });
})();
// company page process section js ends here
