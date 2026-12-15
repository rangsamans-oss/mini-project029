import { products } from './products.js'

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]')
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart))
}

function render() {
  const cart = getCart()
  const rows = cart
    .map(item => {
      const p = products.find(x => x.id === item.id)
      return p ? { ...p, qty: item.qty } : null
    })
    .filter(Boolean)

  const total = rows.reduce((sum, r) => sum + r.price * r.qty, 0)

  document.querySelector('#app').innerHTML = `
    <section class="mx-auto max-w-3xl px-6 py-16">
      <h1 class="text-center text-3xl font-bold">ตะกร้าสินค้า</h1>
      ${rows.length === 0
        ? `<p class="mt-10 text-center text-stone-600">ยังไม่มีสินค้าในตะกร้า</p>
           <div class="mt-6 text-center">
             <a href="/products" class="rounded-lg bg-flame px-6 py-2 font-semibold text-white hover:bg-flame-dark">ไปเลือกสินค้า</a>
           </div>`
        : `
        <div class="mt-8 space-y-4">
          ${rows.map(r => `
            <div class="flex items-center justify-between rounded-lg border p-4">
              <div>
                <div class="font-semibold">${r.icon} ${r.name}</div>
                <div class="text-flame">${r.price.toLocaleString()} บาท</div>
              </div>
              <div class="flex items-center gap-3">
                <button data-dec="${r.id}" class="rounded border px-3 py-1">-</button>
                <span>${r.qty}</span>
                <button data-inc="${r.id}" class="rounded border px-3 py-1">+</button>
                <button data-del="${r.id}" class="ml-2 text-red-600">ลบ</button>
              </div>
            </div>`).join('')}
        </div>
        <div class="mt-8 flex items-center justify-between border-t pt-6">
          <span class="text-xl font-bold">รวมทั้งหมด</span>
          <span class="text-2xl font-bold text-flame">${total.toLocaleString()} บาท</span>
        </div>
        <button id="clear" class="mt-6 w-full rounded bg-carbon py-3 text-white hover:bg-flame">
          ล้างตะกร้า
        </button>`}
    </section>`

  document.querySelectorAll('[data-inc]').forEach(b =>
    b.addEventListener('click', () => change(Number(b.dataset.inc), 1)))
  document.querySelectorAll('[data-dec]').forEach(b =>
    b.addEventListener('click', () => change(Number(b.dataset.dec), -1)))
  document.querySelectorAll('[data-del]').forEach(b =>
    b.addEventListener('click', () => remove(Number(b.dataset.del))))
  const clear = document.querySelector('#clear')
  if (clear) clear.addEventListener('click', () => { saveCart([]); render() })
}

function change(id, delta) {
  const cart = getCart()
  const item = cart.find(i => i.id === id)
  if (item) item.qty += delta
  saveCart(cart.filter(i => i.qty > 0))
  render()
}

function remove(id) {
  saveCart(getCart().filter(i => i.id !== id))
  render()
}

export function cartpage() {
  render()
}