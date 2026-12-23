# Masala Chai · accessible recipe layout

A small recipe page with adjustable servings, built for the DevConnect Verified
Internship accessible layout task. Plain HTML, CSS and JavaScript: no framework,
no build step, no dependencies.

## What it is

One recipe (masala chai) with a servings stepper. Changing the servings rescales
every ingredient amount and announces the new value to screen readers. A
nutrition dialog and a tips disclosure add the interactive pieces a keyboard
review needs.

## How to run it

Open `index.html` in any modern browser. That is the whole setup.

## How to use it

- Use **−** and **+** to change the servings (1 to 8). Ingredient amounts update,
  and the chosen value is kept in the URL (`?servings=3`) so a reload or a shared
  link shows the same recipe.
- Open **View nutrition** for the per-cup table; close it with **Close** or Escape.
- Expand **Tips** if you want the milk note.

## Keyboard operation

Everything on the page is reachable and operable without a mouse:

- **Tab / Shift+Tab** move through the page in visual order:
  `−` → `+` → `Tips` → `View nutrition` → (inside the dialog) `Close`.
- **Enter / Space** activate the focused button, and open or close the `Tips`
  disclosure.
- The nutrition dialog is a native `<dialog>` opened with `showModal()`:
  - **Escape** closes it.
  - Focus moves into the dialog when it opens and returns to the
    **View nutrition** button when it closes.
- Every focused element shows a visible outline (`:focus-visible`), and the
  `−` / `+` buttons are disabled at the range limits, so they drop out of the
  tab order there. When a button disables while focused, focus moves to its
  sibling instead of being lost to the page.
- The servings value is an `<output aria-live="polite">`, so screen readers
  announce each change.

## Responsive behavior

Mobile-first. The two content panels are stacked in one column and become two
columns from 44rem upward. The layout is checked at 320px: no horizontal
scrolling, and the stepper and ingredient rows fit a 320px viewport.

## What it deliberately does not do

- No unit conversion (metric only).
- The nutrition table is static sample data and does not scale with servings.

## Printing

The page has print styles: the stepper, the nutrition button and the footer are
hidden, the columns stack, and the recipe prints as a plain sheet.
