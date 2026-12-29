# Add your reaction
1. Fork and clone the repository. Copy src/template into src/reactions/yourname-effect (lowercase letters, digits and hyphens, starting with a letter).
2. Edit meta.json. Supply a short name, GitHub username and duration in seconds from 2 to 8.
3. Edit index.js. Return an SVG fragment for each normalized time t from 0 to 1. Start at (0,225) and finish at (800,225). Keep IDs unique and styles local. Use only original or properly licensed artwork. Avoid network requests, global changes, timers, random state and dependencies.
4. Run npm test. Open index.html?reaction=yourname-effect through npm run dev for an isolated preview. Check seeking, replay and mobile layout.
5. Submit only your folder and include a demo in the PR. Maintainers can prefix folders with the next three-digit number to set playback order. Unnumbered entries follow in alphabetical order.

Be welcoming. Critique the work respectfully and keep private information out of issues and submissions.
