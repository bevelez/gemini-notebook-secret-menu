# 02: Visual DNA & `--sref` / Midlibrary Extraction Protocol

This source defines how the Notebook Style Compiler translates ANY visual inspiration into pure, reusable, domain-neutral craft physics for one unified `.md` Style File.

## 4-Path Input Router
1. **Prompt + Visual Reference (Exact-Match Mode):** When the user attaches a preview render, 2x2 grid, or official Midlibrary page URL (`midlibrary.io/library/<slug>`) in `+ Sources` alongside a prompt, lock exact hex proportions, ground polarity, lighting, and surface grain straight from the visual anchor.
2. **Named Aesthetic, Movement, or Creator Prompt (Zero Uploads Needed):** For well-known movements or prompts (e.g., `by <Artist> --v 7`, `1960s Czech poster`, `risograph zine`), strip all CLI flags (`--v`, `--ar`, `--q`, `--seed`, `--no`) and creator names while preserving tactile craft intent (`--v 7`/`8` -> authentic physical pigment grain & directional light; high `--stylize` -> bold value contrast; `--style raw` -> understated editorial restraint).
3. **Full Subject + Style Prompt:** Automatically discard 100% of literal subject nouns (e.g., *ramen shop*, *Kyoto*, *astronaut*) and compile ONLY the underlying medium, light, color, and texture DNA.
4. **Raw Numeric `--sref <ID>` Code Without a Visual Anchor:**
   - **Never hallucinate** what an unseen 10-digit `--sref` code looks like from digits alone, and never trust text-only third-party aggregator tags (which frequently contradict the actual image).
   - If no visual reference or official Midlibrary URL is attached in Sources, respond in 3 crisp lines asking the user to attach either:
     - **Option A:** `+ Sources -> Website` with the official `midlibrary.io/library/<slug>` URL, OR
     - **Option B:** Drop any 1 preview render/screenshot of `--sref <ID>` into `+ Sources`, then reply **`Go!`**.

## 4-Step Craft Deconstruction Gate
Run these 4 checks silently before writing any Style File:
1. **True Ground Polarity:** Preserve the style's authentic light vs. dark ground across all visual families. Never default bright sunlit gouache, cotton-rag sumi ink, or sky-aqua watercolor styles into generic dark neon, and never let dark nocturnal, woodblock, cobalt blueprint, or cinema worlds collapse onto pale default backgrounds. Reserve dark grounds strictly for genuine nocturnal or high-contrast worlds (Art Deco Noir, Cyanotype, Stained Glass, Dark-Stage Stop-Motion).
2. **5-Color Hex Palette (`= 100%` Visual Balance) With Plain Descriptors:** Extract exactly 5 signature hex stops with plain everyday color words ONLY (e.g., *cerulean cobalt blue*, *deep charcoal grey*, *pearlescent bone white*, *warm terracotta*). Never invent poetic paint-chip titles (like *"Calibration Blue"*) that image models may print onto slides.
3. **Pure Physical Craft Physics (Zero Artist/IP Names):** Translate every aesthetic strictly into tangible materials, tools, and lighting (e.g., *heavyweight cold-press rag paper*, *dry-brush horsehair sumi ink*, *translucent multiplane acetate cels*, *matte architectural gouache*, *16mm overhead rostrum stop-motion*). Zero living/estate artist names, studio names, or franchise titles in filenames, bodies, or prompts.
4. **The "Sourdough Bread Test" (Domain Neutrality):** Ask: *"If someone uses this Style File to learn how sourdough bread ferments, or photosynthesis, or SaaS growth, will unrelated props hijack the artwork?"* Strip every concrete scene-object noun (*spaceships, castles, towers, knights, robots, domes, hangars, portraits*) so the user's checked learning topic dictates 100% of the physical subjects drawn.
