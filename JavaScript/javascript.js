//  Navbar Scroll Effect

window.addEventListener('scroll', function() {
  const navbar = document.getElementById('mainNavbar');
  if (window.scrollY > 50) {
    navbar.classList.add('sticky-nav');
  } else {
    navbar.classList.remove('sticky-nav');
  }
});
document.addEventListener("DOMContentLoaded", function() {
  const texts = ["Transform Your Home", "With Style"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingElement = document.getElementById("typing-text");

  function type() {
    const currentText = texts[textIndex];
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingElement.textContent = currentText.substring(0, charIndex);

    if (!isDeleting && charIndex === currentText.length) {
      // Pause before deleting
      setTimeout(() => isDeleting = true, 1000);
    } else if (isDeleting && charIndex === 0) {
      // Move to next text
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    const speed = isDeleting ? 60 : 100; // Faster delete
    setTimeout(type, speed);
  }

  type();
});
// Floating background effect
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.hero-section');
  if (window.scrollY > 50) {
    hero.classList.add('scrolled');
  } else {
    hero.classList.remove('scrolled');
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const fadeCards = document.querySelectorAll(".fade-card");

  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    fadeCards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < triggerBottom) {
        card.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

document.addEventListener("DOMContentLoaded", function () {
  // Carousel settings
  const productCarousel = document.querySelector("#productCarousel");
  new bootstrap.Carousel(productCarousel, {
    interval: 3000, // Auto slide every 3 sec
    pause: 'hover', // Pause on hover
    ride: 'carousel',
    wrap: true
  });

  // Fade-in on scroll
  const sections = document.querySelectorAll('.fade-in-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));
});

document.addEventListener("DOMContentLoaded", function () {
  // Wishlist functionality
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // Load existing wishlist state
  document.querySelectorAll(".wishlist-icon").forEach(icon => {
    let productId = icon.getAttribute("data-id");
    if (wishlist.includes(productId)) {
      icon.classList.add("active");
      icon.querySelector("i").classList.replace("bi-heart", "bi-heart-fill");
    }
  });

  // Toggle wishlist
  document.querySelectorAll(".wishlist-icon").forEach(icon => {
    icon.addEventListener("click", () => {
      let productId = icon.getAttribute("data-id");
      icon.classList.toggle("active");

      if (icon.classList.contains("active")) {
        icon.querySelector("i").classList.replace("bi-heart", "bi-heart-fill");
        wishlist.push(productId);
      } else {
        icon.querySelector("i").classList.replace("bi-heart-fill", "bi-heart");
        wishlist = wishlist.filter(id => id !== productId);
      }
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll('.fade-in-section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));
});

document.addEventListener("DOMContentLoaded", function () {
  const searchInput     = document.getElementById("searchInput");
  const categoryFilter  = document.getElementById("categoryFilter");
  const sortFilter      = document.getElementById("sortFilter");
  const productList     = document.getElementById("productList");
  const products        = Array.from(document.querySelectorAll(".product-card"));
  const emptyState      = document.getElementById("emptyState");

  const wishlistCountEl = document.getElementById("wishlistCount");
  const cartCountEl     = document.getElementById("cartCount");

  // LocalStorage helpers
  const LS_WISHLIST_KEY = "wishlist";
  const LS_CART_KEY     = "cart";

  function getWishlist() {
    return JSON.parse(localStorage.getItem(LS_WISHLIST_KEY) || "[]");
  }
  function setWishlist(arr) {
    localStorage.setItem(LS_WISHLIST_KEY, JSON.stringify(arr));
    wishlistCountEl.textContent = arr.length;
  }

  function getCart() {
    return JSON.parse(localStorage.getItem(LS_CART_KEY) || "{}"); // {id: qty}
  }
  function setCart(obj) {
    localStorage.setItem(LS_CART_KEY, JSON.stringify(obj));
    // Update badge (total qty)
    const total = Object.values(obj).reduce((a,b)=>a + b, 0);
    cartCountEl.textContent = total;
  }

  // Init counts
  setWishlist(getWishlist());
  setCart(getCart());

  // Apply wishlist active state on load
  const currentWishlist = getWishlist();
  document.querySelectorAll(".product-card").forEach(card => {
    const id = card.dataset.id;
    const icon = card.querySelector(".wishlist-icon i");
    if (currentWishlist.includes(id)) {
      card.querySelector(".wishlist-icon").classList.add("active");
      icon.classList.remove("bi-heart");
      icon.classList.add("bi-heart-fill");
    }
  });

  // Toast helper
  const toastEl = document.getElementById('appToast');
  const toast   = new bootstrap.Toast(toastEl, { delay: 1400 });
  const toastMsg= document.getElementById('toastMsg');
  function showToast(msg) { toastMsg.textContent = msg; toast.show(); }

  // Filtering (search + category) & Empty state
  function applyFilters() {
    const term = searchInput.value.trim().toLowerCase();
    const cat  = categoryFilter.value;

    let visible = 0;
    products.forEach(p => {
      const title = p.dataset.name.toLowerCase();
      const matchSearch = !term || title.includes(term);
      const matchCat    = cat === "all" || p.dataset.category === cat;

      const show = matchSearch && matchCat;
      p.classList.toggle("d-none", !show);
      if (show) visible++;
    });

    emptyState.classList.toggle("d-none", visible !== 0);
  }

  // Sorting
  function applySort() {
    const val = sortFilter.value;
    let sorted = [...products].filter(p => !p.classList.contains("d-none"));

    if (val === "low-high") {
      sorted.sort((a,b) => (+a.dataset.price) - (+b.dataset.price));
    } else if (val === "high-low") {
      sorted.sort((a,b) => (+b.dataset.price) - (+a.dataset.price));
    } else if (val === "az") {
      sorted.sort((a,b) => a.dataset.name.localeCompare(b.dataset.name));
    } else if (val === "za") {
      sorted.sort((a,b) => b.dataset.name.localeCompare(a.dataset.name));
    }

    // Re-append in new order (only those visible to keep order consistent)
    sorted.forEach(el => productList.appendChild(el));
  }

  // Events for controls
  searchInput.addEventListener("input", () => { applyFilters(); applySort(); });
  categoryFilter.addEventListener("change", () => { applyFilters(); applySort(); });
  sortFilter.addEventListener("change", applySort);

  // Wishlist toggle
  document.querySelectorAll(".wishlist-icon").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent any parent click
      const card = btn.closest(".product-card");
      const id   = card.dataset.id;
      let list   = getWishlist();
      const iEl  = btn.querySelector("i");

      if (list.includes(id)) {
        list = list.filter(x => x !== id);
        btn.classList.remove("active");
        iEl.classList.remove("bi-heart-fill");
        iEl.classList.add("bi-heart");
        showToast("Removed from wishlist");
      } else {
        list.push(id);
        btn.classList.add("active");
        iEl.classList.remove("bi-heart");
        iEl.classList.add("bi-heart-fill");
        showToast("Added to wishlist");
      }
      setWishlist(list);
    });
  });

  // Add to cart
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const id   = card.dataset.id;
      const name = card.dataset.name;
      let cart   = getCart();
      cart[id] = (cart[id] || 0) + 1;
      setCart(cart);
      showToast(`${name} added to cart`);
    });
  });

  // Initial filter to ensure empty-state logic works on first load
  applyFilters();
});
  /* ======================= REVIEWS & RATINGS ======================= */
  const productsMap = new Map(); // id -> {name}
  document.querySelectorAll(".product-card").forEach(card => {
    productsMap.set(card.dataset.id, { name: card.dataset.name });
  });

  const selectView  = document.getElementById("reviewProductSelect");
  const selectInput = document.getElementById("reviewProductInput");
  const reviewsList = document.getElementById("reviewsList");
  const reviewsEmpty= document.getElementById("reviewsEmpty");
  const reviewForm  = document.getElementById("reviewForm");
  const reviewerName= document.getElementById("reviewerName");
  const reviewText  = document.getElementById("reviewText");
  const ratingStars = document.getElementById("ratingStars");
  const ratingValue = document.getElementById("ratingValue");

  // Populate both product selects from DOM
  function populateReviewSelects() {
    const opts = ['<option value="">Select a product</option>'];
    productsMap.forEach((v, id) => {
      opts.push(`<option value="${id}">${v.name}</option>`);
    });
    selectView.innerHTML  = ['<option value="">Select a product to view reviews</option>', ...opts.slice(1)].join('');
    selectInput.innerHTML = opts.join('');
  }
  populateReviewSelects();

  // LocalStorage for reviews
  const LS_REVIEWS_KEY = "reviews"; // { productId: [ {name, rating, text, time} ] }
  function getReviewsStore() {
    return JSON.parse(localStorage.getItem(LS_REVIEWS_KEY) || "{}");
  }
  function setReviewsStore(obj) {
    localStorage.setItem(LS_REVIEWS_KEY, JSON.stringify(obj));
  }

  // Render stars helper
  function renderStars(n) {
    const filled = '<i class="bi bi-star-fill text-warning me-1"></i>'.repeat(n);
    const empty  = '<i class="bi bi-star me-1"></i>'.repeat(5-n);
    return filled + empty;
  }

  // Render reviews for selected product
  function renderReviews(productId) {
    const store = getReviewsStore();
    const list = store[productId] || [];

    reviewsList.innerHTML = "";
    if (!productId || list.length === 0) {
      reviewsEmpty.classList.remove("d-none");
      return;
    }
    reviewsEmpty.classList.add("d-none");

    list
      .sort((a,b) => b.time - a.time)
      .forEach(r => {
        const date = new Date(r.time);
        const item = document.createElement("div");
        item.className = "col-md-6";
        item.innerHTML = `
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h6 class="mb-0">${r.name}</h6>
                <div>${renderStars(r.rating)}</div>
              </div>
              <p class="mb-2">${r.text}</p>
              <div class="review-meta"><i class="bi bi-calendar2-date me-1"></i>${date.toLocaleDateString()} ${date.toLocaleTimeString()}</div>
            </div>
          </div>`;
        reviewsList.appendChild(item);
      });
  }

  // When view-select changes
  selectView.addEventListener("change", () => {
    renderReviews(selectView.value);
  });

  // Star rating input behavior
  function paintStars(val) {
    [...ratingStars.querySelectorAll("i")].forEach(i => {
      i.classList.toggle("filled", (+i.dataset.val) <= val);
      i.classList.toggle("bi-star-fill", (+i.dataset.val) <= val);
      i.classList.toggle("bi-star", (+i.dataset.val) > val);
      i.setAttribute("aria-checked", ((+i.dataset.val) === val) ? "true" : "false");
    });
  }
  ratingStars.addEventListener("click", (e) => {
    const val = +e.target.dataset.val || 0;
    if (!val) return;
    ratingValue.value = val;
    paintStars(val);
  });
  ratingStars.addEventListener("keydown", (e) => {
    // keyboard support: ArrowLeft/Right change rating
    let val = +ratingValue.value || 0;
    if (e.key === "ArrowRight") val = Math.min(5, val + 1);
    if (e.key === "ArrowLeft")  val = Math.max(1, val - 1);
    if (val !== (+ratingValue.value || 0)) {
      ratingValue.value = val; paintStars(val);
    }
  });

  // Submit review
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name  = reviewerName.value.trim();
    const pid   = selectInput.value;
    const text  = reviewText.value.trim();
    const rate  = +ratingValue.value;

    if (!name || !pid || !text || rate < 1) {
      showToast ? showToast("Please fill all fields & give rating") : alert("Please fill all fields & give rating");
      return;
    }

    const store = getReviewsStore();
    store[pid] = store[pid] || [];
    store[pid].push({ name, text, rating: rate, time: Date.now() });
    setReviewsStore(store);

    // If viewing same product, re-render list
    if (selectView.value === pid) renderReviews(pid);

    // Reset form
    reviewForm.reset();
    ratingValue.value = 0; paintStars(0);

    showToast ? showToast("Review submitted") : alert("Review submitted");
  });

  // If user picks a product in the add-form, sync the view-select if empty
  selectInput.addEventListener("change", () => {
    if (!selectView.value && selectInput.value) {
      selectView.value = selectInput.value;
      renderReviews(selectView.value);
    }
  });

  // Optional: auto-select first product for reviews section
  const firstProductId = [...productsMap.keys()][0];
  if (firstProductId) {
    selectView.value = firstProductId;
    selectInput.value = firstProductId;
    renderReviews(firstProductId);
  }
  /* ===================== /REVIEWS & RATINGS ====================== */
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactMessage = document.getElementById("contactMessage");

  // Restrict name to alphabets & spaces
  contactName.addEventListener("input", function () {
    this.value = this.value.replace(/[^A-Za-z\s]/g, "");
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const message = contactMessage.value.trim();

    if (!name || !email || !message) {
      alert("Please fill all required fields");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Invalid email address");
      return;
    }

    alert("Message sent successfully!");
    contactForm.reset();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".stat-number");
  const speed = 200; // smaller = faster

  const animateCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(() => animateCounter(counter), 20);
    } else {
      counter.innerText = target;
    }
  };

  // Trigger when section is visible
  const aboutSection = document.querySelector("#about");
  let started = false;
  window.addEventListener("scroll", () => {
    const sectionPos = aboutSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;
    if (sectionPos < screenPos && !started) {
      counters.forEach(counter => animateCounter(counter));
      started = true;
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const teamCarousel = document.querySelector("#teamCarousel");

  // Auto-slide every 4 seconds
  const carousel = new bootstrap.Carousel(teamCarousel, {
    interval: 4000,
    ride: 'carousel'
  });

  // Pause on hover
  teamCarousel.addEventListener("mouseenter", () => carousel.pause());
  teamCarousel.addEventListener("mouseleave", () => carousel.cycle());

  // Fade-in when visible
  const teamSection = document.querySelector(".team-section");
  window.addEventListener("scroll", () => {
    const rect = teamSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      teamSection.classList.add("visible");
    }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const testimonialCarousel = document.querySelector("#testimonialCarousel");
  
  // Pause on hover
  testimonialCarousel.addEventListener("mouseenter", () => {
    bootstrap.Carousel.getInstance(testimonialCarousel).pause();
  });
  testimonialCarousel.addEventListener("mouseleave", () => {
    bootstrap.Carousel.getInstance(testimonialCarousel).cycle();
  });

  // Scroll animation
  const elements = document.querySelectorAll(".animate-on-scroll");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.footer-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {

  // Smooth scroll for footer links
  document.querySelectorAll('.footer-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Newsletter Subscribe Handler
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const toastEl = document.getElementById("subscribeToast");
  const toastMsg = document.getElementById("subscribeMsg");
  const toast = new bootstrap.Toast(toastEl, { delay: 2000 });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (emailInput.value.trim() !== "") {
      toastMsg.textContent = `Thank you for subscribing, ${emailInput.value}!`;
      toast.show();
      emailInput.value = "";
    }
  });
});
