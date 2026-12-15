export function homepage() {
  document.querySelector('#app').innerHTML = `
    <section class="flex flex-col items-center justify-center text-center py-32 px-6">
      <h1 class="text-5xl font-bold text-flame">🍓 ผลไม้สดจากสวน</h1>
      <p class="mt-4 text-stone-600">สตรอว์เบอร์รีหวานฉ่ำ มะม่วงสุกหอม คัดเกรดทุกลูก ส่งตรงจากสวน</p>
      <a href="/products"
         class="mt-8 rounded-lg bg-flame px-8 py-3 font-semibold text-white hover:bg-flame-dark">
        ดูสินค้าทั้งหมด
      </a>
    </section>

    <section class="mx-auto grid max-w-4xl gap-6 px-6 pb-24 sm:grid-cols-2">
      <a href="/products?cat=strawberry" class="rounded-xl border p-8 text-center transition hover:border-flame hover:shadow-lg">
        <div class="text-5xl">🍓</div>
        <h2 class="mt-3 text-xl font-bold">สตรอว์เบอร์รี</h2>
        <p class="text-stone-600">หวานอมเปรี้ยว สดใหม่ทุกวัน</p>
      </a>
      <a href="/products?cat=mango" class="rounded-xl border p-8 text-center transition hover:border-flame hover:shadow-lg">
        <div class="text-5xl">🥭</div>
        <h2 class="mt-3 text-xl font-bold">มะม่วง</h2>
        <p class="text-stone-600">หอม หวาน เนื้อแน่น</p>
      </a>
    </section>
  `
}