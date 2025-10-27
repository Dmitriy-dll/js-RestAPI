const API_URL = 'https://dummyjson.com/products'
const loadBtn = document.getElementById('load')
const productList = document.getElementById('productList')

loadBtn.addEventListener('click', loadProducts)

async function loadProducts() {
  try {
    loadBtn.disabled = true
    loadBtn.textContent = 'Завантаження...'

    const response = await fetch(API_URL)
    const data = await response.json()

    renderProducts(data.products)

    loadBtn.textContent = 'Оновити список'
    loadBtn.disabled = false
  } catch (error) {
    console.error('Помилка:', error)
    productList.innerHTML = `<div class="text-danger text-center">❌ Не вдалося завантажити дані.</div>`
    loadBtn.textContent = 'Спробувати ще раз'
    loadBtn.disabled = false
  }
}

function renderProducts(products) {
  productList.innerHTML = ''
  products.forEach(p => {
    const card = document.createElement('div')
    card.className = 'col-md-4 col-lg-3 d-flex'

    card.innerHTML = `
      <div class="card shadow-sm product-card flex-fill">
        <img src="${p.thumbnail}" class="card-img-top" alt="${p.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.title}</h5>
          <p class="text-muted small mb-1">${p.category}</p>
          <p class="card-text flex-grow-1">${p.description}</p>
          <p class="fw-bold text-success mb-2">💵 ${p.price}$</p>
          <p class="text-warning mb-3">⭐ ${p.rating}</p>
          <a href="#" class="btn btn-primary w-100 mt-auto">Детальніше</a>
        </div>
      </div>
    `
    productList.appendChild(card)
  })
}
