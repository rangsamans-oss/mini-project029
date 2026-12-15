import './style.css'
import { homepage } from './pages/home.js'
import { productsPage, initProductsPage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'

const app = document.querySelector('#app')
const path = location.pathname

if (path === '/products') {
  app.innerHTML = productsPage()
  initProductsPage()
} else if (path === '/cart') {
  cartpage()
} else if (path === '/admin') {
  adminpage()
} else {
  homepage()
}