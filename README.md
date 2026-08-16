# Spiral Galaxy

An interactive 3D spiral galaxy built with Three.js. The particle system is
generated procedurally at runtime, with camera orbit controls and an
automatic fly-by animation.

## Running the project

The page relies on ES modules loaded from a CDN, so it must be served over
HTTP instead of opened directly as a local file.

Options:

- **VS Code** - install the "Live Server" extension, right-click `index.html`
  and choose "Open with Live Server".
- **Python** - run `python -m http.server 8000` from the project folder, then
  open `http://localhost:8000`.
- **Node.js** - run `npx serve .` from the project folder and follow the URL
  it prints.

## Controls

- Click and drag to orbit the camera.
- Scroll to zoom.
- The camera also drifts around the galaxy automatically.

## Customisation

All generation parameters live in `galaxySettings` at the top of `script.js`:

| Setting            | Description                         |
| ------------------ | ----------------------------------- |
| `count`            | Number of particles                 |
| `radius`           | Galaxy radius                       |
| `branches`         | Number of spiral arms               |
| `spin`             | How tightly the arms curl           |
| `randomness`       | Amount of scatter around the arms   |
| `randomnessPower`  | Scatter falloff towards the core    |
| `insideColor`      | Colour near the centre              |
| `outsideColor`     | Colour at the outer edge            |
