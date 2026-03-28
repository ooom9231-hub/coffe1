// ...existing code...
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ====== 1. Header Scroll Effect ====== */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ====== 2. Nav Links Active on Scroll ====== */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');

  if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 60;
        if (window.scrollY >= sectionTop) {
          current = section.id || '';
        }
      });

      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    });
  }

  /* ====== 3. Back to Top Button ====== */
  const backToTop = document.createElement('button');
  backToTop.id = 'backToTop';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerText = '⬆';
  document.body.appendChild(backToTop);

  backToTop.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 12px 16px;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    display: none;
    z-index: 100;
  `;

  window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ====== 4. Menu Items Hover Shadow/Zoom (Optional JS Fallback) ====== */
  const menuItems = document.querySelectorAll('.item');
  if (menuItems.length > 0) {
    menuItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-6px) scale(1.02)';
        item.style.boxShadow = '0 12px 24px rgba(0,0,0,0.5)';
      });
      item.addEventListener('mouseleave', () => {
        item.style.transform = '';
        item.style.boxShadow = '';
      });
    });
  }

  /* ====== 5. Simple Carousel for Hot Drinks ====== */
  const carousel = document.querySelector('.carousel .slides');
  const slideImgs = document.querySelectorAll('.carousel .slides img');
  let index = 0;

  const nextBtn = document.querySelector('.carousel .next');
  const prevBtn = document.querySelector('.carousel .prev');

  if (nextBtn && prevBtn && carousel && slideImgs.length > 0) {
    // ensure a smooth transform transition
    carousel.style.transition = carousel.style.transition || 'transform 0.4s ease';

    nextBtn.addEventListener('click', () => {
      index = (index + 1) % slideImgs.length;
      carousel.style.transform = `translateX(-${index * 100}%)`;
    });

    prevBtn.addEventListener('click', () => {
      index = (index - 1 + slideImgs.length) % slideImgs.length;
      carousel.style.transform = `translateX(-${index * 100}%)`;
    });
  }

  /* ====== 6. Optional: Smooth scroll for nav links (robust) ====== */
  if (navLinks.length > 0) {
    navLinks.forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) {
          const id = href.slice(1);
          if (!id) return;
          const target = document.getElementById(id);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
        // Non-fragment links behave normally
      });
    });
  }
});
// ...existing code...
// سلة الطلبات
let cart = [];

// اختيار جميع الأصناف
const menuItems = document.querySelectorAll('.item');
const cartCount = document.getElementById('cart-count');
const cartPopup = document.getElementById('cart-popup');
const cartItemsList = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartIcon = document.getElementById('cart-icon');
const closeCartBtn = document.getElementById('close-cart');

// إضافة صنف عند الضغط على الصورة أو العنصر كله
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    const name = item.querySelector('h4').innerText;
    const price = parseFloat(item.querySelector('.price').innerText.replace('$',''));

    // إضافة الصنف للسلة
    cart.push({ name, price });

    // تحديث عدد العناصر
    cartCount.innerText = cart.length;

    // تحديث محتوى السلة
    renderCart();
  });
});

// عرض/إخفاء السلة عند الضغط على أيقونة السلة
cartIcon.addEventListener('click', () => {
  cartPopup.classList.toggle('hidden');
});

// إغلاق السلة
closeCartBtn.addEventListener('click', () => cartPopup.classList.add('hidden'));

// دالة لتحديث محتوى السلة
function renderCart() {
  cartItemsList.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement('li');
    li.innerHTML = `${item.name} - $${item.price.toFixed(2)} <button onclick="removeItem(${index})">❌</button>`;
    cartItemsList.appendChild(li);
  });

  cartTotal.innerText = total.toFixed(2);
}

// دالة لإزالة عنصر من السلة
function removeItem(index) {
  cart.splice(index, 1);
  cartCount.innerText = cart.length;
  renderCart();
}
