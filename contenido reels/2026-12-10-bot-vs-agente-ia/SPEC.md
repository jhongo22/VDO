# SPEC · `cartoon-bot-vs-agente-ia` (Rediseño v2)

- **Resolución:** `1080×1920`, `30 fps`, duración total `50.603 s`
- **Dirección creativa:** Two-World Editorial UI Motion Film (`motionmaxxing` + `motion-designer` + `motion-doctrine` + `cut-the-curve` + `short-form-video` + `caption-animation`)
  - **Acto I (Escenas 1–2 · `0.000 .. 18.900 s`):** Mundo frío/burocrático del bot tradicional (`#EAEFEA` papel técnico → `#111619` pizarra oscura, acento carmesí `#C93B2B` / `#E0483A`).
  - **Acto II (Escenas 3–5 · `18.900 .. 50.603 s`):** Mundo oficial de **Autonomek** (*Forest Night* `#070d0a`, superficies `#0f1b15`, acento *Mineral Jade* `#A5D0B9` / `#6EE7B7`).
- **Tipografía (local en `assets/fonts/`):** `Inter Tight` (700/800), `Inter` (500/600/700), `JetBrains Mono` (700), `Figtree` (700).
- **Subtítulos (`captions.html`):** Banda `bottom: 240px` (`y ≈ 1585..1680`), píldora oscura `#070d0a` (`88%`), `Inter Tight 800 52px`, resaltado semántico `#FBBF24` / `#F87171` (Acto I) y `#A5D0B9` / `#6EE7B7` (Acto II).
- **Zona segura de escena:** `y ≈ 250 .. 1460`, `x = 74 .. 1006`.
- **Cierre (`scene5-cta.html`):** Tarjeta de contacto con sitio web oficial (`autonomek.com`) y WhatsApp/teléfono (`+57 301 014 7443`).
- **Voz y música:** ElevenLabs Liam (`vo-1..vo-5`) + `assets/bgm/music-bed.mp3` (`data-fx-carve` strength `0.76`) + SFX sincronizados.
- **Costuras (`ledger.json`):**
  - `scene1-laberinto` (`0.000 .. 8.533`) → `cut-the-curve` LEFT → `scene2-bucle` (`8.533 .. 18.900`)
  - `scene2-bucle` → `zoom-through` Z+ (cambio de mundo) → `scene3-agente` (`18.900 .. 30.100`)
  - `scene3-agente` → `cut-the-curve` LEFT → `scene4-humano` (`30.100 .. 41.600`)
  - `scene4-humano` → `cut-the-curve` UP (elevación de cierre) → `scene5-cta` (`41.600 .. 50.603`)
