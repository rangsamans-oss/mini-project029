export const products = [
  { id: 1, cat: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี พันธุ์พระราชทาน 80', price: 30 },
  { id: 2, cat: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รี พันธุ์ 329 ', price: 45 },
  { id: 3, cat: 'strawberry', icon: '🍓', name: 'สตรอว์เบอร์รีแช่แข็ง (ถุง 1 กก.)', price: 55 },
  { id: 4, cat: 'mango', icon: '🥭', name: 'มะม่วงน้ำดอกไม้สุก (กก.)', price: 50 },
  { id: 5, cat: 'mango', icon: '🥭', name: 'มะม่วงโชคอนันต์ (กก.)', price: 60 },
  { id: 6, cat: 'mango', icon: '🥭', name: 'มะม่วงมหาชนก (กก.)', price: 40 },
]

const filters = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'strawberry', label: 'สตรอว์เบอร์รี' },
  { key: 'mango', label: 'มะม่วง' },
]

const pillClass = (active) =>
  `rounded-full border px-6 py-2 transition ${
    active
      ? 'border-flame bg-flame text-white'
      : 'border-carbon bg-white text-carbon hover:border-flame hover:text-flame'
  }`

function cardHTML(p) {
  return `
    <div class="flex flex-col items-center rounded-xl border border-carbon px-6 py-8 text-center">
      <div class="mb-3 text-5xl">${p.icon}</div>
      <h3 class="mb-2 text-sm font-semibold">${p.name}</h3>
      <p class="mb-4 text-flame">${p.price.toLocaleString()} บาท</p>
      <button data-add="${p.id}"
        class="rounded-md bg-carbon px-6 py-2 text-white transition hover:bg-flame">
        เพิ่มลงตะกร้า
      </button>
    </div>`
}

export function productsPage() {
  const cat = new URLSearchParams(location.search).get('cat') || 'all'
  const list = cat === 'all' ? products : products.filter((p) => p.cat === cat)

  return `
    <section class="mx-auto max-w-5xl px-6 py-14">
      <h1 class="mb-8 text-center text-3xl font-bold">สินค้า</h1>

      <div id="filters" class="mb-10 flex justify-center gap-3">
        ${filters.map((f) => `<button data-filter="${f.key}" class="${pillClass(f.key === cat)}">${f.label}</button>`).join('')}
      </div>

      <div id="grid" class="grid gap-6 md:grid-cols-3">
        ${list.map(cardHTML).join('')}
      </div>
    </section>
  `
}

// เรียกหลังจากเอา productsPage() ไปใส่ใน #app แล้ว
export function initProductsPage() {
  const grid = document.querySelector('#grid')
  const filterBox = document.querySelector('#filters')

  filterBox.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]')
    if (!btn) return
    const key = btn.dataset.filter

    filterBox.querySelectorAll('button').forEach((b) => {
      b.className = pillClass(b === btn)
    })

    const list = key === 'all' ? products : products.filter((p) => p.cat === key)
    grid.innerHTML = list.map(cardHTML).join('')
  })

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]')
    if (!btn) return
    const id = Number(btn.dataset.add)

    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const item = cart.find((i) => i.id === id)
    if (item) item.qty += 1
    else cart.push({ id, qty: 1 })
    localStorage.setItem('cart', JSON.stringify(cart))

    btn.textContent = 'เพิ่มแล้ว ✓'
    setTimeout(() => (btn.textContent = 'เพิ่มลงตะกร้า'), 1000)
  })
}