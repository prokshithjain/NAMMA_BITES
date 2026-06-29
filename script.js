/* ============================================
   NAMMA BITES — JavaScript
   Food Delivery App — Full Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ══════════════════════════════════════════
  // 1. MOBILE NAVIGATION
  // ══════════════════════════════════════════
  const nav = document.querySelector('.nav');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileLinks = document.querySelectorAll('.nav__mobile-menu a');

  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('menu-open');
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('menu-open'));
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('menu-open') && !nav.contains(e.target)) {
      nav.classList.remove('menu-open');
    }
  });

  // ══════════════════════════════════════════
  // 2. NAVBAR SCROLL EFFECT
  // ══════════════════════════════════════════
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 100);
  });

  // ══════════════════════════════════════════
  // 3. CITY / DISTRICT SELECTOR
  // ══════════════════════════════════════════
  const citySelector = document.getElementById('city-selector');
  const cityBtn = document.getElementById('city-btn');
  const cityDropdown = document.getElementById('city-dropdown');
  const cityNameEl = document.getElementById('city-name');
  const cityTitle = document.getElementById('city-title');
  const cityOptions = document.querySelectorAll('.nav__city-option');

  let activeCity = 'Bangalore'; // Default city

  function setCity(city, autoDetected = false) {
    activeCity = city;
    cityOptions.forEach(o => o.classList.remove('active'));
    
    // Find option and add active
    const option = Array.from(cityOptions).find(o => o.dataset.city === city);
    if(option) option.classList.add('active');

    // Update displayed city name
    if (cityNameEl) cityNameEl.textContent = city;
    if (cityTitle) cityTitle.textContent = city.toUpperCase();

    // Show toast and apply filters
    if (autoDetected) {
      if (typeof showToast === 'function') showToast(`📍 Auto-detected location: ${city}`);
    } else {
      if (typeof showToast === 'function') showToast(`📍 Switched to ${city}!`);
    }
    applyFilters();
  }

  // GEOLOCATION AUTO-DETECT
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      
      const cities = [
        { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
        { name: 'Mysore', lat: 12.2958, lng: 76.6394 },
        { name: 'Mangalore', lat: 12.9141, lng: 74.8560 },
        { name: 'Hubli', lat: 15.3647, lng: 75.1240 },
        { name: 'Mandya', lat: 12.5218, lng: 76.8951 },
        { name: 'Belgaum', lat: 15.8497, lng: 74.4977 }
      ];

      // Find closest city
      let closest = cities[0];
      let minDistance = Infinity;
      cities.forEach(c => {
        const dist = Math.sqrt(Math.pow(c.lat - lat, 2) + Math.pow(c.lng - lng, 2));
        if (dist < minDistance) {
          minDistance = dist;
          closest = c;
        }
      });

      setCity(closest.name, true);
    }, (error) => {
      console.log("Geolocation error or denied:", error);
    });
  }

  if (cityBtn) {
    cityBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      citySelector.classList.toggle('open');
    });
  }

  cityOptions.forEach(option => {
    option.addEventListener('click', () => {
      setCity(option.dataset.city);
      citySelector.classList.remove('open');
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (citySelector && !citySelector.contains(e.target)) {
      citySelector.classList.remove('open');
    }
  });

  // ══════════════════════════════════════════
  // 4. VEG / NON-VEG DIET FILTER
  // ══════════════════════════════════════════
  const dietBtns = document.querySelectorAll('.diet-btn');
  const cards = document.querySelectorAll('.card');
  const dishCards = document.querySelectorAll('.dish-card');

  let activeDiet = 'all';
  let activeCategory = 'all';

  dietBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dietBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDiet = btn.dataset.diet;
      applyFilters();
    });
  });

  // ══════════════════════════════════════════
  // 5. CUISINE CATEGORY FILTER
  // ══════════════════════════════════════════
  const filterPills = document.querySelectorAll('.filter-pill');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category;
      applyFilters();
    });
  });

  // Combined filter function (DYNAMIC RENDERING)
  function applyFilters() {
    // 1. Filter Restaurants
    const filteredRestaurants = (window.restaurantsData || []).filter(res => {
      const matchCategory = (activeCategory === 'all' || res.category === activeCategory);
      const matchDiet = (activeDiet === 'all' || res.diet === activeDiet);
      const matchCity = (res.city === activeCity);
      return matchCategory && matchDiet && matchCity;
    });

    const grid = document.getElementById('restaurants-grid');
    if (grid) {
      grid.innerHTML = filteredRestaurants.map(res => `
        <div class="card animate-on-scroll">
          <div class="card__image-wrap">
            <img class="card__image" src="${res.image}" alt="${res.name}">
            <span class="card__badge">★ ${res.rating}</span>
            <span class="card__diet-badge card__diet-badge--${res.diet.replace('-', '')}">●</span>
          </div>
          <div class="card__content">
            <h3 class="card__name">${res.name}</h3>
            <div class="card__meta">
              <span>${res.category.replace('-', ' ').toUpperCase()}</span>
              <span class="card__meta-divider"></span>
              <span>${res.location}</span>
            </div>
            <div class="card__price">₹${res.price}</div>
            <button class="btn btn--primary btn--sm add-to-cart" data-name="${res.name}" data-price="${res.price}">
              ORDER <span class="btn__arrow">›</span>
            </button>
          </div>
        </div>
      `).join('');
    }

    // 2. Filter Dishes
    const filteredDishes = (window.dishesData || []).filter(dish => {
      const matchCategory = (activeCategory === 'all' || dish.category === activeCategory);
      const matchDiet = (activeDiet === 'all' || dish.diet === activeDiet);
      return matchCategory && matchDiet;
    });

    // Helper to render dish category
    function renderDishScroll(containerId, categoryFilter, forceJain = false) {
      const scroll = document.getElementById(containerId);
      if (!scroll) return;
      
      const finalDishes = forceJain ? filteredDishes.filter(d => d.diet === 'jain') : 
        filteredDishes.filter(d => {
          if (d.diet === 'jain') return false; 
          if (categoryFilter === 'all') return true;
          if (containerId === 'north-indian-scroll' && (d.category === 'north-indian' || d.category === 'biryani')) return true;
          if (containerId === 'continental-scroll' && (d.category === 'continental' || d.category === 'brewpub')) return true;
          return d.category === categoryFilter;
        });

      if (finalDishes.length === 0) {
        scroll.parentElement.style.display = 'none';
      } else {
        scroll.parentElement.style.display = 'block';
        scroll.innerHTML = finalDishes.map(dish => `
          <div class="dish-card">
            <div class="dish-card__image-wrap">
              <img class="dish-card__image" src="${dish.image}" alt="${dish.name}">
              <span class="dish-card__diet dish-card__diet--${dish.diet.replace('-', '')}">●</span>
            </div>
            <h3 class="dish-card__name">${dish.name}</h3>
            <p class="dish-card__restaurant">${dish.restaurant}</p>
            <div class="dish-card__price">₹${dish.price}</div>
            <button class="btn btn--primary btn--sm add-to-cart" data-name="${dish.name}" data-price="${dish.price}">ADD</button>
          </div>
        `).join('');
      }
    }

    renderDishScroll('jain-scroll', 'all', true);
    renderDishScroll('south-indian-scroll', 'south-indian');
    renderDishScroll('north-indian-scroll', 'north-indian'); 
    renderDishScroll('continental-scroll', 'continental'); 
    renderDishScroll('desserts-scroll', 'desserts');

    if (window.bindAddToCart) {
      window.bindAddToCart();
    }
    
    if (window.observeNewElements) {
      window.observeNewElements();
    }
  }
  
  // Initial filter application
  applyFilters();

  // ══════════════════════════════════════════
  // 6. FULLY WORKING CART SYSTEM & FLOATING SUBMIT
  // ══════════════════════════════════════════
  const cart = [];
  const DELIVERY_FEE = 40;

  // DOM elements
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');
  const navCartBtn = document.getElementById('nav-cart');
  const cartBadge = document.getElementById('cart-count');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartEmptyState = document.getElementById('cart-empty');
  const cartFooter = document.getElementById('cart-footer');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartDelivery = document.getElementById('cart-delivery');
  const cartTotal = document.getElementById('cart-total');
  const cartCheckout = document.getElementById('cart-checkout');
  const floatingSubmit = document.getElementById('floating-submit');
  const floatingCount = document.getElementById('floating-count');

  // Open cart sidebar
  function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // Close cart sidebar
  function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (navCartBtn) navCartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (floatingSubmit) floatingSubmit.addEventListener('click', openCart);

  // Add item to cart
  function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price: parseInt(price), qty: 1 });
    }
    renderCart();
    showToast(`${name} added! 🛒`);

    // Bounce the cart badge
    if (cartBadge) {
      cartBadge.style.transform = 'scale(1.4)';
      setTimeout(() => { cartBadge.style.transform = 'scale(1)'; }, 200);
    }
  }

  // Remove item from cart
  function removeFromCart(name) {
    const index = cart.findIndex(item => item.name === name);
    if (index > -1) {
      cart.splice(index, 1);
      renderCart();
    }
  }

  // Update item quantity
  function updateQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(name);
    } else {
      renderCart();
    }
  }

  // Render cart UI
  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // Update badge
    if (cartBadge) cartBadge.textContent = totalItems;

    // Handle Floating Submit Button
    if (floatingSubmit && floatingCount) {
      if (totalItems > 0) {
        floatingSubmit.classList.add('visible');
        floatingSubmit.style.display = 'flex';
        floatingCount.textContent = `${totalItems} item${totalItems > 1 ? 's' : ''} · ₹${subtotal}`;
      } else {
        floatingSubmit.classList.remove('visible');
        setTimeout(() => {
          if(cart.length === 0) floatingSubmit.style.display = 'none';
        }, 300);
      }
    }

    // Empty state
    if (cart.length === 0) {
      if (cartEmptyState) cartEmptyState.style.display = 'flex';
      if (cartItemsContainer) cartItemsContainer.style.display = 'none';
      if (cartFooter) cartFooter.style.display = 'none';
      return;
    }

    if (cartEmptyState) cartEmptyState.style.display = 'none';
    if (cartItemsContainer) cartItemsContainer.style.display = 'block';
    if (cartFooter) cartFooter.style.display = 'block';

    // Render items
    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item__info">
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__price">₹${item.price * item.qty}</div>
          </div>
          <div class="cart-item__controls">
            <button class="cart-item__qty-btn" data-action="decrease" data-name="${item.name}">−</button>
            <span class="cart-item__qty">${item.qty}</span>
            <button class="cart-item__qty-btn" data-action="increase" data-name="${item.name}">+</button>
            <button class="cart-item__remove" data-name="${item.name}" title="Remove">🗑</button>
          </div>
        </div>
      `).join('');

      // Attach event listeners to cart item buttons
      cartItemsContainer.querySelectorAll('.cart-item__qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.name;
          const action = btn.dataset.action;
          updateQty(name, action === 'increase' ? 1 : -1);
        });
      });

      cartItemsContainer.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', () => {
          removeFromCart(btn.dataset.name);
        });
      });
    }

    // Update totals
    if (cartSubtotal) cartSubtotal.textContent = `₹${subtotal}`;
    if (cartDelivery) cartDelivery.textContent = subtotal > 500 ? 'FREE' : `₹${DELIVERY_FEE}`;
    const total = subtotal + (subtotal > 500 ? 0 : DELIVERY_FEE);
    if (cartTotal) cartTotal.textContent = `₹${total}`;
  }

  // Checkout button
  if (cartCheckout) {
    cartCheckout.addEventListener('click', () => {
      if (cart.length === 0) return;
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const delivery = total > 500 ? 0 : DELIVERY_FEE;
      const grandTotal = total + delivery;

      showToast(`Order submitted! Total: ₹${grandTotal} 🎉`);

      // Clear cart
      cart.length = 0;
      renderCart();
      setTimeout(closeCart, 1500);
    });
  }

  // Attach add-to-cart to all buttons
  window.bindAddToCart = function() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const name = btn.dataset.name || 'Item';
        const price = btn.dataset.price || '100';
        addToCart(name, price);
      });
    });
  };
  window.bindAddToCart();

  // Initialize cart render
  renderCart();

  // ══════════════════════════════════════════
  // 7. FEATURED CAROUSEL
  // ══════════════════════════════════════════
  const carousel = document.querySelector('.featured__carousel');
  const dots = document.querySelectorAll('.featured__dot');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  let autoPlayInterval;

  function getCardWidth() {
    const card = carousel?.querySelector('.featured-card');
    if (!card) return 400;
    return card.offsetWidth + 32;
  }

  function scrollToIndex(index) {
    if (!carousel) return;
    carousel.scrollTo({ left: getCardWidth() * index, behavior: 'smooth' });
  }

  function updateDots() {
    if (!carousel || !dots.length) return;
    const activeIndex = Math.round(carousel.scrollLeft / getCardWidth());
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => scrollToIndex(parseInt(dot.dataset.index)));
  });

  if (prevBtn && carousel) {
    prevBtn.addEventListener('click', () => carousel.scrollBy({ left: -getCardWidth(), behavior: 'smooth' }));
  }
  if (nextBtn && carousel) {
    nextBtn.addEventListener('click', () => carousel.scrollBy({ left: getCardWidth(), behavior: 'smooth' }));
  }

  if (carousel) {
    carousel.addEventListener('scroll', updateDots);

    function startAutoPlay() {
      autoPlayInterval = setInterval(() => {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if (carousel.scrollLeft >= maxScroll - 10) {
          carousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carousel.scrollBy({ left: getCardWidth(), behavior: 'smooth' });
        }
      }, 5000);
    }

    startAutoPlay();
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carousel.addEventListener('mouseleave', startAutoPlay);
  }

  // ══════════════════════════════════════════
  // 8. SCROLL ANIMATIONS
  // ══════════════════════════════════════════
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  animatedElements.forEach(el => observer.observe(el));
  
  window.observeNewElements = function() {
    const unobserved = document.querySelectorAll('.animate-on-scroll:not(.visible)');
    unobserved.forEach(el => observer.observe(el));
  };

  // ══════════════════════════════════════════
  // 9. SMOOTH SCROLL NAV LINKS
  // ══════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = 68;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - navHeight,
          behavior: 'smooth'
        });
        nav.classList.remove('menu-open');
      }
    });
  });

  // ══════════════════════════════════════════
  // 10. SEARCH FUNCTIONALITY
  // ══════════════════════════════════════════
  const searchToggle = document.getElementById('search-toggle');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchInput = document.getElementById('search-input');
  const searchClose = document.getElementById('search-close');
  const searchResults = document.querySelector('.search__results');

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.classList.add('open');
      setTimeout(() => searchInput?.focus(), 100);
    });
  }

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('open');
      if (searchInput) searchInput.value = '';
      if (searchResults) searchResults.innerHTML = '';
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay?.classList.contains('open')) {
      searchOverlay.classList.remove('open');
      if (searchInput) searchInput.value = '';
      if (searchResults) searchResults.innerHTML = '';
    }
  });

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      searchResults.innerHTML = '';
      if (!query) return;

      const rData = window.restaurantsData || [];
      const matches = rData.filter(r =>
        r.name.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        searchResults.innerHTML = `<div style="color:var(--color-blush-highlight);font-size:16px;padding:24px 0;opacity:0.6;">No restaurants found for "${query}"</div>`;
        return;
      }

      matches.forEach(match => {
        const item = document.createElement('div');
        item.className = 'search__result-item';
        item.innerHTML = `<div><div class="search__result-name">${match.name}</div><div class="search__result-cuisine">${match.category} · ${match.diet} · ${match.city}</div></div>`;
        item.addEventListener('click', () => {
          searchOverlay.classList.remove('open');
          searchInput.value = '';
          searchResults.innerHTML = '';
          
          if (activeCity !== match.city && match.city) {
            setCity(match.city);
          }
          
          const restaurantsSection = document.getElementById('restaurants');
          if (restaurantsSection) {
            const navHeight = 68;
            window.scrollTo({
              top: restaurantsSection.getBoundingClientRect().top + window.scrollY - navHeight,
              behavior: 'smooth'
            });
          }
        });
        searchResults.appendChild(item);
      });
    });
  }

  // ══════════════════════════════════════════
  // 11. PARALLAX HERO
  // ══════════════════════════════════════════
  const hero = document.querySelector('.hero');
  const floatImgs = document.querySelectorAll('.hero__float-img');

  if (hero && floatImgs.length) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      floatImgs.forEach((img, index) => {
        const factor = (index + 1) * 0.015;
        img.style.transform = `translate(${(mouseX - centerX) * factor}px, ${(mouseY - centerY) * factor}px)`;
      });
    });

    hero.addEventListener('mouseleave', () => {
      floatImgs.forEach(img => { img.style.transform = ''; });
    });
  }

  // ══════════════════════════════════════════
  // 12. BACK TO TOP BUTTON
  // ══════════════════════════════════════════
  const backToTop = document.createElement('button');
  backToTop.id = 'back-to-top';
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ══════════════════════════════════════════
  // 13. TOAST NOTIFICATIONS
  // ══════════════════════════════════════════
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('out');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  // ══════════════════════════════════════════
  // 14. TOUCH DEVICE FIXES
  // ══════════════════════════════════════════
  if ('ontouchstart' in window) {
    document.querySelectorAll('.card').forEach(card => {
      card.style.transform = 'none';
    });
  }
  // ══════════════════════════════════════════
  // 15. ITEM DETAIL MODAL
  // ══════════════════════════════════════════
  const detailModalOverlay = document.getElementById('detail-modal-overlay');
  const detailModalClose = document.getElementById('detail-modal-close');
  const dImg = document.getElementById('detail-modal-img');
  const dTitle = document.getElementById('detail-modal-title');
  const dBadge = document.getElementById('detail-modal-badge');
  const dRest = document.getElementById('detail-modal-restaurant');
  const dRating = document.getElementById('detail-modal-rating');
  const dPrice = document.getElementById('detail-modal-price');
  const dDesc = document.getElementById('detail-modal-desc');
  const dAdd = document.getElementById('detail-modal-add');

  function openModal(data) {
    if (!detailModalOverlay) return;
    dImg.src = data.image;
    dTitle.textContent = data.name;
    dBadge.textContent = (data.diet || '').toUpperCase();
    dRest.textContent = data.restaurant || data.location || 'Legendary Kitchen';
    
    if (data.rating) {
      dRating.textContent = `★ ${data.rating}`;
      dRating.style.display = 'block';
    } else {
      dRating.style.display = 'none';
    }
    
    dPrice.textContent = `₹${data.price}`;
    
    // Generate a beautiful description dynamically
    let desc = `Experience the authentic taste of ${data.name}. `;
    if (data.rating) {
      desc += `Prepared by elite chefs at ${data.name.split(' ')[1] || 'this restaurant'}, known for their exceptional culinary skills. `;
    } else {
      desc += `A signature delicacy from ${data.restaurant}, prepared using traditional recipes and the finest ingredients. `;
    }
    desc += `Perfectly crafted to satisfy your cravings for premium ${data.category ? data.category.replace('-', ' ') : ''} food.`;
    
    dDesc.textContent = desc;

    // Update the Add to Cart button
    dAdd.dataset.name = data.name;
    dAdd.dataset.price = data.price;
    
    detailModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!detailModalOverlay) return;
    detailModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (detailModalClose) {
    detailModalClose.addEventListener('click', closeModal);
  }
  if (detailModalOverlay) {
    detailModalOverlay.addEventListener('click', (e) => {
      if (e.target === detailModalOverlay) closeModal();
    });
  }

  // Handle Add to cart from inside modal
  if (dAdd) {
    dAdd.addEventListener('click', () => {
      addToCart(dAdd.dataset.name, dAdd.dataset.price);
      closeModal();
    });
  }

  // Event Delegation for Opening Modal
  document.body.addEventListener('click', (e) => {
    // If we clicked the ADD button, don't open the modal
    if (e.target.closest('.add-to-cart')) return;

    // Clicked on a Restaurant Card
    const rCard = e.target.closest('.card');
    if (rCard) {
      const name = rCard.querySelector('.card__name').textContent;
      const priceTxt = rCard.querySelector('.card__price').textContent.replace('₹', '');
      const img = rCard.querySelector('.card__image').src;
      const rating = rCard.querySelector('.card__badge').textContent.replace('★ ', '');
      const location = rCard.querySelector('.card__meta').children[2].textContent;
      // Figure out diet from badge class
      const badge = rCard.querySelector('.card__diet-badge');
      let diet = 'veg';
      if (badge.classList.contains('card__diet-badge--nonveg')) diet = 'non-veg';
      if (badge.classList.contains('card__diet-badge--jain')) diet = 'jain';

      openModal({
        name, price: priceTxt, image: img, rating, location, diet, category: 'Restaurant'
      });
      return;
    }

    // Clicked on a Dish Card
    const dCard = e.target.closest('.dish-card');
    if (dCard) {
      const name = dCard.querySelector('.dish-card__name').textContent;
      const priceTxt = dCard.querySelector('.dish-card__price').textContent.replace('₹', '');
      const img = dCard.querySelector('.dish-card__image').src;
      const restaurant = dCard.querySelector('.dish-card__restaurant').textContent;
      
      const badge = dCard.querySelector('.dish-card__diet');
      let diet = 'veg';
      if (badge.classList.contains('dish-card__diet--nonveg')) diet = 'non-veg';
      if (badge.classList.contains('dish-card__diet--jain')) diet = 'jain';

      openModal({
        name, price: priceTxt, image: img, restaurant, diet, category: 'Dish'
      });
      return;
    }
  });

});
