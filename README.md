# Chain.exe
One click. Infinite chaos. Built by everyone.

Open index.html directly and press Start Chain. Space toggles playback. Use Reactions to jump to any scene. GitHub avatars and the hosted star count need a connection. Animation works offline.

## Development
Use Node 22 or later. No dependencies. Run npm run dev and open http://127.0.0.1:5173. Refresh after edits. Run npm test to rebuild the standalone index.html and smoke-test playback with a simulated DOM.

The five opening scenes share a panoramic SVG. Community scenes follow in separate 800 × 450 frames. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Publishing
For [openduniya/Chain.exe](https://github.com/openduniya/Chain.exe), select GitHub Actions as the Pages source. Push to main to build and publish the standalone page. Keep the generated index.html out of reaction PRs. Review all contributed JavaScript and SVG before merging. Validation does not sandbox code.
