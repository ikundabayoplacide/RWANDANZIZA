import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import About from "../views/About.vue"
import Login from "../views/Login.vue"
import Register from "../views/Register.vue"
import Services from "../views/Services.vue"
import Contact from "../views/Contact.vue"
import Gallery from "../views/Gallery.vue"
import Kigali from "../views/destinations/Kigali.vue"
import Northern from "../views/destinations/Northern.vue"
import Western from "../views/destinations/Western.vue"
import Eastern from "../views/destinations/Eastern.vue"
import Southern from "../views/destinations/Southern.vue"

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/about", name: "About", component: About },
  { path: "/services", name: "Services", component: Services },
  { path: "/contacts", name: "Contact", component: Contact },
  { path: "/login", name: "Login", component: Login },
  { path: "/register", name: "Register", component: Register },
  { path: "/gallery", name: "Gallery", component: Gallery },
  { path: "/destinations/kigali", name: "Kigali", component: Kigali },
  { path: "/destinations/northern", name: "Northern", component: Northern },
  { path: "/destinations/western", name: "Western", component: Western },
  { path: "/destinations/eastern", name: "Eastern", component: Eastern },
  { path: "/destinations/southern", name: "Southern", component: Southern },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
