# Bunk Buddy — Ascent Labs Task 2

Bunk Buddy is a responsive attendance calculator built with HTML, CSS, and vanilla JavaScript.

## Features
- Calculates attendance percentage.
- At or above 75%: shows the maximum consecutive upcoming classes that can be missed while staying at or above 75%.
- Below 75%: shows the minimum consecutive classes to attend to reach at least 75%.
- Validates empty, negative, decimal, zero-total, and attended-greater-than-total inputs.
- Responsive desktop and mobile layout.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter total classes held and classes attended.
4. Click **Calculate my attendance**.

No installation, backend, build step, or API key is required.

## Sample output
- 40 total, 32 attended → 80.00% → 2 safe bunks.
- 40 total, 30 attended → 75.00% → 0 safe bunks.
- 40 total, 20 attended → 50.00% → attend the next 40 classes in a row to reach 75%.

## Calculation logic
Let T = total classes held and A = classes attended.

- Attendance percentage = (A / T) × 100.
- If attendance is at least 75%, safe bunks = floor(A / 0.75 − T).
- If attendance is below 75%, recovery classes = ceil((0.75T − A) / 0.25).

Inputs are whole classes. The calculation assumes each future class has equal weight and no other attendance changes occur.

## GitHub Pages deployment
1. Push the project files to the `main` branch.
2. Open repository **Settings → Pages**.
3. Select **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
4. Wait for GitHub Pages to publish the site.

## Project note
Bunk Buddy is a student-built educational calculator for Ascent Labs Level 1 Task 2. It does not connect to a college attendance system or store submitted values.
