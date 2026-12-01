// ===================================================
// BLISS FULL DAYS — MAIN JAVASCRIPT
// ===================================================

(function() {
    'use strict';

    // ---- GLOBALS ----
    let allProducts = [];
    let filteredProducts = [];

    // ---- DOM CONTENT LOADED ----
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        setupMobileNav();
        populateShopData();
        setupWhatsApp();
        loadProducts();
        setupProductSearch();
        setupCategoryFilter();
        setupProductModal();
        setupFormHandler();
        setYear();
        smoothScrollFix();
    }

    // ===== MOBILE NAVIGATION =====
    function setupMobileNav() {
        const toggle = document.getElementById('menu-toggle');
        const nav = document.getElementById('navigation');
        
        if (!toggle || !nav) return;

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when clicking a link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== POPULATE SHOP DATA =====
    function populateShopData() {
        if (typeof SHOP === 'undefined') return;

        // Contact info — matches the new contact-cards structure
        const phoneLink  = document.getElementById('contact-phone');
        const phoneText  = document.getElementById('contact-phone-text');
        const emailLink  = document.getElementById('contact-email');
        const emailText  = document.getElementById('contact-email-text');
        const addressEl  = document.getElementById('contact-address');
        const hoursEl    = document.getElementById('opening-hours');

        if (phoneLink) phoneLink.href = `tel:${SHOP.phone.replace(/\s/g, '')}`;
        if (phoneText) phoneText.textContent = SHOP.phone;

        if (emailLink) emailLink.href = `mailto:${SHOP.email}`;
        if (emailText) emailText.textContent = SHOP.email;

        if (addressEl) addressEl.textContent = SHOP.address;
        if (hoursEl)   hoursEl.textContent   = SHOP.openingHours;

        // Footer
        const footerPhone = document.getElementById('footer-phone');
        const footerEmail = document.getElementById('footer-email');
        const footerHours = document.getElementById('footer-hours');

        if (footerPhone) {
            footerPhone.textContent = SHOP.phone;
            footerPhone.href = `tel:${SHOP.phone.replace(/\s/g, '')}`;
        }

        if (footerEmail) {
            footerEmail.textContent = SHOP.email;
            footerEmail.href = `mailto:${SHOP.email}`;
        }

        if (footerHours) footerHours.textContent = SHOP.openingHours;
    }

    // ===== WHATSAPP =====
    function setupWhatsApp() {
        if (typeof SHOP === 'undefined' || !SHOP.whatsapp) return;

        const whatsappEls = document.querySelectorAll('[data-whatsapp]');
        const defaultMessage = `Hello! I would like to enquire about your products at Bliss Full Days.`;

        whatsappEls.forEach(el => {
            const message = el.getAttribute('data-message') || defaultMessage;
            el.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
            el.target = '_blank';
            el.rel = 'noopener noreferrer';
        });
    }

    // ===== LOAD PRODUCTS =====
    function loadProducts() {
        if (typeof products === 'undefined' || !Array.isArray(products)) {
            showEmptyState('No products available');
            return;
        }

        allProducts = [...products];
        filteredProducts = [...products];

        populateCategories();
        renderProducts(filteredProducts);

        // Update product count badge
        const countEl = document.getElementById('product-count');
        if (countEl) countEl.textContent = allProducts.length;
    }

    // ===== RENDER PRODUCTS =====
    function renderProducts(productsToRender) {
        const grid = document.getElementById('product-grid');
        if (!grid) return;

        if (productsToRender.length === 0) {
            showEmptyState('No products found');
            return;
        }

        grid.innerHTML = productsToRender.map(product => createProductCard(product)).join('');

        // Attach event listeners
        grid.querySelectorAll('[data-product-id]').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('a[data-whatsapp]')) return; // Don't open modal if WhatsApp link clicked
                const id = parseInt(card.getAttribute('data-product-id'), 10);
                openProductModal(id);
            });
        });
    }

    function createProductCard(product) {
        const imageEl = product.image
            ? `<img src="${product.image}" alt="${product.name}" class="product-card-img" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'product-card-img-placeholder\\'><svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'48\\' height=\\'48\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'1.5\\' stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\'><path d=\\'M12 22c-4.97 0-9-1.79-9-4V6\\'/><path d=\\'M3 6c0-2.21 4.03-4 9-4s9 1.79 9 4\\'/><path d=\\'M21 6v12c0 2.21-4.03 4-9 4\\'/><path d=\\'M12 10c-3.31 0-6-.9-6-2s2.69-2 6-2 6 .9 6 2-2.69 2-6 2z\\'/></svg></div>';">`
            : `<div class="product-card-img-placeholder"><i data-lucide="flask-conical"></i></div>`;

        const whatsappMsg = `Hello! I am interested in *${product.name}*. Can you provide more information?`;

        return `
            <article class="product-card" data-product-id="${product.id}">
                ${imageEl}
                <div class="product-card-body">
                    <div class="product-cat">${product.category}</div>
                    <h3>${product.name}</h3>
                    <p class="product-desc-short">${product.description || ''}</p>
                    <div class="product-card-actions">
                        <a href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(whatsappMsg)}"
                           class="btn btn-primary btn-order"
                           target="_blank"
                           rel="noopener"
                           onclick="event.stopPropagation();">
                           <svg class="wa-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>Order via WhatsApp
                        </a>
                        <a href="tel:${SHOP.phone.replace(/\s/g, '')}"
                           class="btn btn-outline btn-call"
                           onclick="event.stopPropagation();">
                           <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.63a16 16 0 0 0 5.46 5.46l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Call
                        </a>
                    </div>
                </div>
            </article>
        `;
    }

    function showEmptyState(message) {
        const grid = document.getElementById('product-grid');
        if (!grid) return;
        grid.innerHTML = `<p class="empty-msg">${message}</p>`;
    }

    // ===== PRODUCT SEARCH =====
    function setupProductSearch() {
        const searchInput = document.getElementById('product-search');
        if (!searchInput) return;

        searchInput.addEventListener('input', debounce(() => {
            const query = searchInput.value.trim().toLowerCase();
            filterProducts(query, getCurrentCategory());
        }, 300));
    }

    function getCurrentCategory() {
        const select = document.getElementById('category-filter');
        return select ? select.value : 'all';
    }

    // ===== CATEGORY FILTER =====
    function populateCategories() {
        const select = document.getElementById('category-filter');
        if (!select) return;

        const categories = [...new Set(allProducts.map(p => p.category))].sort();
        
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            select.appendChild(option);
        });
    }

    function setupCategoryFilter() {
        const select = document.getElementById('category-filter');
        if (!select) return;

        select.addEventListener('change', () => {
            const searchInput = document.getElementById('product-search');
            const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
            filterProducts(query, select.value);
        });
    }

    function filterProducts(query, category) {
        let results = [...allProducts];

        // Category filter
        if (category !== 'all') {
            results = results.filter(p => p.category === category);
        }

        // Search filter
        if (query) {
            results = results.filter(p => 
                p.name.toLowerCase().includes(query) ||
                (p.description && p.description.toLowerCase().includes(query)) ||
                p.category.toLowerCase().includes(query)
            );
        }

        filteredProducts = results;
        renderProducts(filteredProducts);
    }

    // ===== PRODUCT MODAL =====
    function setupProductModal() {
        const overlay = document.getElementById('modal-overlay');
        const closeBtn = document.getElementById('modal-close');

        if (!overlay || !closeBtn) return;

        closeBtn.addEventListener('click', closeProductModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeProductModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('open')) {
                closeProductModal();
            }
        });
    }

    function openProductModal(productId) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;

        const overlay = document.getElementById('modal-overlay');
        const modalBody = document.getElementById('modal-body');

        if (!overlay || !modalBody) return;

        const imageEl = product.image
            ? `<img src="${product.image}" alt="${product.name}" class="modal-img">`
            : '';

        const whatsappMsg = `Hello! I would like to order *${product.name}*. Please confirm availability.`;
        const enquiryMsg = `Hello! I need more information about *${product.name}*.`;

        modalBody.innerHTML = `
            ${imageEl}
            <div class="modal-info">
                <div class="modal-cat">${product.category}</div>
                <h2>${product.name}</h2>
                <p class="modal-desc">${product.description || 'Product description coming soon.'}</p>
                ${product.use ? `
                    <div class="modal-use">
                        <strong>How to Use</strong>
                        ${product.use}
                    </div>
                ` : ''}
                <div class="modal-actions">
                    <a href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(whatsappMsg)}"
                       class="btn btn-primary"
                       target="_blank"
                       rel="noopener">
                       <svg class="wa-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>Order via WhatsApp
                    </a>
                    <a href="https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(enquiryMsg)}"
                       class="btn btn-outline"
                       target="_blank"
                       rel="noopener">
                       <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px;"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>Ask a Question
                    </a>
                </div>
            </div>
        `;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeProductModal() {
        const overlay = document.getElementById('modal-overlay');
        if (!overlay) return;

        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // ===== FORM HANDLER =====
    function setupFormHandler() {
        const form = document.getElementById('enquiry-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Basic client-side validation
            const name = form.querySelector('#f-name').value.trim();
            const phone = form.querySelector('#f-phone').value.trim();
            const type = form.querySelector('#f-type').value;
            const message = form.querySelector('#f-message').value.trim();

            if (!name || !phone || !type || !message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }

            // For now, redirect to WhatsApp (no backend)
            const formData = {
                name,
                phone,
                email: form.querySelector('#f-email').value.trim(),
                type,
                product: form.querySelector('#f-product').value.trim(),
                message
            };

            const whatsappMessage = formatEnquiryForWhatsApp(formData);
            const whatsappLink = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

            showFormMessage('Redirecting to WhatsApp...', 'success');
            
            setTimeout(() => {
                window.open(whatsappLink, '_blank');
                form.reset();
                showFormMessage('Form cleared. You can submit another enquiry anytime.', 'success');
            }, 800);
        });
    }

    function formatEnquiryForWhatsApp(data) {
        return `
*ENQUIRY FROM WEBSITE*

*Name:* ${data.name}
*Phone:* ${data.phone}
${data.email ? `*Email:* ${data.email}` : ''}
*Enquiry Type:* ${data.type}
${data.product ? `*Product:* ${data.product}` : ''}

*Message:*
${data.message}
        `.trim();
    }

    function showFormMessage(msg, type = 'info') {
        const noteEl = document.getElementById('form-note');
        if (!noteEl) return;

        noteEl.textContent = msg;
        noteEl.style.color = type === 'error' ? '#d64545' : type === 'success' ? '#2d7a52' : '#637566';
    }

    // ===== YEAR =====
    function setYear() {
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    // ===== SMOOTH SCROLL FIX =====
    function smoothScrollFix() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '#home') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();
                
                const headerHeight = document.getElementById('header')?.offsetHeight || 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            });
        });
    }

    // ===== UTILITY: DEBOUNCE =====
    function debounce(fn, delay) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn.apply(this, args), delay);
        };
    }

})();
