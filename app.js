const MIN_SERVINGS = 1
const MAX_SERVINGS = 8

const output = document.querySelector("#servings")
const decrease = document.querySelector("#decrease")
const increase = document.querySelector("#increase")
const amounts = document.querySelectorAll(".amount")
const nutrition = document.querySelector("#nutrition")
const openNutrition = document.querySelector("#open-nutrition")

let servings = 2

function formatAmount(value) {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

function render() {
  output.textContent = `${servings} cup${servings === 1 ? "" : "s"}`
  for (const el of amounts) {
    el.textContent = formatAmount(Number(el.dataset.perServing) * servings)
  }
  const focused = document.activeElement
  decrease.disabled = servings === MIN_SERVINGS
  increase.disabled = servings === MAX_SERVINGS
  // A disabled button loses focus; move it to the sibling so keyboard users keep their place.
  if (focused === decrease && decrease.disabled) increase.focus()
  else if (focused === increase && increase.disabled) decrease.focus()
}

decrease.addEventListener("click", () => {
  servings = Math.max(MIN_SERVINGS, servings - 1)
  render()
})

increase.addEventListener("click", () => {
  servings = Math.min(MAX_SERVINGS, servings + 1)
  render()
})

openNutrition.addEventListener("click", () => {
  nutrition.showModal()
})

// <dialog> handles Escape, the backdrop and returning focus to the trigger.
render()
