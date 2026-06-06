const nav = document.querySelector('#nav');
const navToggle = document.querySelector('#navToggle');
const menuGrid = document.querySelector('#menuGrid');

navToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const formatPrice = price => `AED ${Math.round(price * 3.67)}`;

async function loadMenu() {
  try {
    const res = await fetch('/api/menu');
    const dishes = await res.json();
    menuGrid.innerHTML = dishes.map(dish => `
      <article class="menu-card reveal">
        <figure><img src="${dish.image}" alt="${dish.name}"></figure>
        <div class="menu-body">
          <div class="menu-meta"><span>${dish.category}</span><span>★ ${dish.rating}</span></div>
          <h3>${dish.name}</h3>
          <p>${dish.description}</p>
          <div class="price-line">
            <strong>${formatPrice(dish.price)}</strong>
            <button class="add-btn" data-dish="${dish.name}">Add</button>
          </div>
        </div>
      </article>
    `).join('');
    observeReveals();
    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.querySelector('#orderForm [name="items"]');
        input.value = input.value ? `${input.value}, ${btn.dataset.dish}` : btn.dataset.dish;
        document.querySelector('#order').scrollIntoView({ behavior: 'smooth' });
      });
    });
  } catch (error) {
    menuGrid.innerHTML = '<p>Could not load menu. Please check the server.</p>';
  }
}

async function submitForm(form, endpoint, messageElement) {
  messageElement.textContent = 'Sending...';
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    messageElement.textContent = data.message;
    form.reset();
  } catch (error) {
    messageElement.textContent = error.message;
  }
}

document.querySelector('#orderForm')?.addEventListener('submit', event => {
  event.preventDefault();
  submitForm(event.currentTarget, '/api/orders', document.querySelector('#orderMsg'));
});

document.querySelector('#reserveForm')?.addEventListener('submit', event => {
  event.preventDefault();
  submitForm(event.currentTarget, '/api/reservations', document.querySelector('#reserveMsg'));
});

function observeReveals() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

loadMenu();
observeReveals();
