# Flappy Bird (HTML5 Canvas)

A small Flappy Bird-style game built with **vanilla JavaScript** and **HTML5 Canvas**, structured as **native ES modules** (no bundler/build step).

## Play

- **Flap**: `Space`
- **Restart**: click the **Restart** button on the game-over screen

## Run locally

You can open `index.html` directly, but using a tiny local server is more reliable (module scripts are best served over HTTP).

### Option A: Python (static server)

```bash
python3 -m http.server 5173
```

Open `http://127.0.0.1:5173/`.

### Option B: Node

```bash
npx serve .
```

## Project structure

```text
antigravity/
  index.html        # App shell (canvas + module entrypoint)
  style.css         # Styles
  src/
    main.js         # Wires everything + requestAnimationFrame loop
    config.js       # STATE + createConfig(canvas)
    state.js        # Game state creation + reset
    input.js        # Keyboard/click handlers (Space + restart click)
    game.js         # Physics + update step (calls pipes/collision/score)
    pipes.js        # Pipe spawning/movement + score update
    collision.js    # Circle-rect collision helpers
    render.js       # All drawing + overlay UI
    utils.js        # Small helpers (clamp, rand)
```

## Notes

- Physics uses a standard integration loop each frame: acceleration → velocity → position.
- The update/render loop runs with `requestAnimationFrame` and a clamped `dt` for stability.

