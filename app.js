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
  decrease.disabled = servings === MIN_SERVINGS
  increase.disabled = servings === MAX_SERVINGS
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
