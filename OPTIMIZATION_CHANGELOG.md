# Optimization Changelog

- Used a system font stack instead of external web fonts to remove extra network requests and avoid layout shifts.
- Replaced stock photos and icon libraries with lightweight CSS shapes and inline SVGs, reducing page weight and render-blocking assets.
- Loaded JavaScript with `defer` so the HTML can parse before scripts execute.
- Added semantic landmarks, visible labels, a skip link, keyboard-friendly navigation, strong focus states, and an ARIA live region for form feedback.
- Added `prefers-reduced-motion` handling so animations do not create accessibility issues.
- Kept JavaScript small and dependency-free, improving parse time and reliability.
- Added a concise meta description, theme color, responsive viewport, and SVG favicon.
