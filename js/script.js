// ======== MOBILE MENU TOGGLE ========
document.getElementById('menuToggle')?.addEventListener('click', () => {
  const m = document.getElementById('mobileMenu');
  if (m) m.hidden = !m.hidden;
});

// ===== Scroll To Top =====
document.getElementById('backTop')?.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ======== FORM VALIDATION (Bootstrap style) ========
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        alert("Please fill all required fields correctly!");
      }
      form.classList.add('was-validated');
    });
  });
})();

// ======== FAVORITES SYSTEM ========
function addToFavorites(name, price, image) {
  if (!name || !price || !image) return;

  const product = { name, price, image };
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

  if (!favorites.some(item => item.name === name)) {
    favorites.push(product);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert(`${name} added to favorites!`);
  }
}

document.querySelectorAll('.add-to-favorite').forEach(button => {
  button.addEventListener('click', e => {
    const productCard = e.target.closest('.product-card');
    const name = productCard?.querySelector('h6')?.textContent || '';
    const price = productCard?.querySelector('.fw-semibold')?.textContent || '';
    const image = productCard?.querySelector('img')?.src || '';
    addToFavorites(name, price, image);
  });
});

// ======== CART UPDATE FUNCTION ========
function updateCart() {
  let total = 0;
  document.querySelectorAll('#cartTable tr').forEach(row => {
    const quantityInput = row.querySelector('.quantity-input');
    const priceCell = row.querySelector('td:nth-child(3)');
    const subtotalCell = row.querySelector('.subtotal');
    if (quantityInput && priceCell && subtotalCell) {
      const price = parseInt(priceCell.textContent) || 0;
      const quantity = parseInt(quantityInput.value) || 1;
      const subtotal = price * quantity;
      subtotalCell.textContent = subtotal;
      total += subtotal;
    }
  });
  const totalCell = document.getElementById('totalCell');
  if (totalCell) totalCell.textContent = total + "т";
}

// ======== jQUERY EFFECTS (FADE ON HOVER) ========
if (window.jQuery) {
  $('.product-card').hover(
    function () { $(this).fadeTo(200, 0.8); },
    function () { $(this).fadeTo(200, 1); }
  );
}
