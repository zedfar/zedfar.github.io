import './style.css'
import { initCanvasAnimation } from './canvas'
import { initScrollProgress, initScrollReveal, initSectionMotion } from './scroll'

window.addEventListener('load', () => {
  initCanvasAnimation()
  initScrollProgress()
  initScrollReveal()
  initSectionMotion()
})
