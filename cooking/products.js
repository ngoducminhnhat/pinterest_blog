/**
 * ============================================================================
 * PAYHIP + PAYPAL CENTRAL PRODUCT MANAGER — NICHE: COOKING (Daily Plate Recipes)
 * ============================================================================
 * Automatically renders BOTH Payhip products (with PayPal instant popup checkout)
 * on the /cooking/ homepage AND on EVERY past & future recipe page under /cooking/posts/.
 */
(function initCookingProducts() {
  // Determine relative base path to /cooking/ (works from both /cooking/index.html and /cooking/posts/slug.html)
  const inPostsDir = window.location.pathname.includes('/posts/');
  const base = inPostsDir ? '..' : '.';

  const PRODUCTS = {
    free: {
      payhipKey: '4lmN0',
      url: 'https://payhip.com/b/4lmN0?utm_source=PinterestBlog&utm_medium=organic',
      badge: 'FREE PDF GUIDE',
      title: '20-Minute Dinner Playbook',
      description: 'Get 10 ultra-fast weeknight recipes, our 5-step pantry dinner formula, and a printable meal planner — 100% free.',
      cta: 'Get Free PDF Now',
      cover: `${base}/assets/cover-free.jpg`,
      trust: 'Instant PDF download via Payhip · Free ($0)',
    },
    paid: {
      payhipKey: 'kwO9D',
      url: 'https://payhip.com/b/kwO9D?utm_source=PinterestBlog&utm_medium=organic',
      badge: 'BESTSELLER · 30 RECIPES',
      title: 'The Cozy Dinner Cookbook',
      description: '30 comfort-food favorites that taste better than takeout — creamy pastas, crispy chicken, and 20-minute skillets.',
      cta: 'Buy Now with PayPal',
      cover: `${base}/assets/cover-paid.jpg`,
      trust: 'Instant PDF delivery · Secure checkout with PayPal & Card',
    },
  };

  // Load official Payhip Embed Checkout script so buttons open instant PayPal popup
  if (!document.querySelector('script[src*="payhip.com/payhip.js"]')) {
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.src = 'https://payhip.com/payhip.js';
    s.async = true;
    document.head.appendChild(s);
  }

  function renderInlineBox(product, isPaid) {
    return `
      <aside class="product-promo-box ${isPaid ? 'paid' : ''}">
        <img class="product-cover" src="${product.cover}" alt="${product.title}" loading="lazy" />
        <div>
          <span class="product-tag">${product.badge}</span>
          <h3>${product.title}</h3>
          <p>${product.description}</p>
          <a href="${product.url}"
             class="btn-payhip ${isPaid ? 'paypal' : ''} payhip-buy-button"
             data-theme="none"
             data-product="${product.payhipKey}">
            ${product.cta} &rarr;
          </a>
          <span class="trust-note">${product.trust}</span>
        </div>
      </aside>
    `;
  }

  function renderSidebarBox(product, isPaid) {
    return `
      <h3 class="widget-title">${isPaid ? 'Full Cookbook' : 'Free Download'}</h3>
      <div class="sidebar-product">
        <img src="${product.cover}" alt="${product.title}" loading="lazy" />
        <span class="product-tag" style="align-self:flex-start;">${product.badge}</span>
        <h4>${product.title}</h4>
        <p>${product.description}</p>
        <a href="${product.url}"
           class="btn-payhip ${isPaid ? 'paypal' : ''} payhip-buy-button"
           style="justify-content:center;"
           data-theme="none"
           data-product="${product.payhipKey}">
          ${product.cta}
        </a>
        <span class="trust-note">${product.trust}</span>
      </div>
    `;
  }

  document.querySelectorAll('[data-product-slot="free-inline"]').forEach((el) => {
    el.innerHTML = renderInlineBox(PRODUCTS.free, false);
  });
  document.querySelectorAll('[data-product-slot="paid-inline"]').forEach((el) => {
    el.innerHTML = renderInlineBox(PRODUCTS.paid, true);
  });
  document.querySelectorAll('[data-product-slot="free-sidebar"]').forEach((el) => {
    el.innerHTML = renderSidebarBox(PRODUCTS.free, false);
  });
  document.querySelectorAll('[data-product-slot="paid-sidebar"]').forEach((el) => {
    el.innerHTML = renderSidebarBox(PRODUCTS.paid, true);
  });
})();
