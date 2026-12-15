export function adminpage() {
  document.querySelector('#app').innerHTML = `
    <section class="mx-auto max-w-4xl px-6 py-16">
      <h1 class="text-3xl font-bold text-flame">หน้าแอดมิน</h1>
      <p class="mt-2 text-stone-600">จัดการสินค้า สตรอว์เบอร์รี มะม่วงสุก และคำสั่งซื้อ</p>
    </section>
  `
}