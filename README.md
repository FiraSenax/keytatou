# KeyTatou Studio

[**Open the studio**](https://firasenax.github.io/keytatou/) · [Verify this deployment](docs/deployment.md) · [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**The tattoo studio for security keys.** Illustrated artwork and brush lettering for a 32 × 17 mm panel.

[Download the offline studio](https://github.com/FiraSenax/keytatou/releases/latest/download/keytatou-offline.html) · [Download the skill](https://github.com/FiraSenax/keytatou/releases/latest/download/keytatou.zip)

KeyTatou pairs a [skill for ChatGPT, Codex and Claude](SKILL.md) with a browser editor for the YubiKey 5C NFC and the separate Bio profile. [Open the studio](https://firasenax.github.io/keytatou/) and try Hibiskusnacht, Nach dem Biss, Chromschädel or a monochrome swarm of bats. Ring, contact and LED clearances follow the selected hardware profile from the first thumbnail through to export.

Browse the [project gallery on frank.cloud](https://frank.cloud/projects/keytatou#kt-gallery-title) or [edit Cosmic Cliffs in the studio](https://firasenax.github.io/keytatou/?lang=en&example=cosmic-cliffs). Gallery links select one of eight bundled public designs. Personal edits stay in the browser. The downloaded JSON can be reopened offline.

The Cosmic Cliffs example contains a crop of [Webb’s image of the Carina Nebula](https://esawebb.org/images/weic2205a/) by NASA, ESA, CSA, and STScI under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The studio adds editable lettering and a keyring cutout. This image retains its own licence.

[Quick guide (DE)](docs/guide.html) · [Catalog with rear ring clearance](docs/style-gallery.svg) · [Fit and calibration](references/scan-v2.md) · [Artwork provenance](references/rights-and-provenance.md)

## Choose your language

[Deutsch](https://firasenax.github.io/keytatou/?lang=de) · [English](https://firasenax.github.io/keytatou/?lang=en) · [Français](https://firasenax.github.io/keytatou/?lang=fr) · [Svenska](https://firasenax.github.io/keytatou/?lang=sv) · [Español](https://firasenax.github.io/keytatou/?lang=es)

The globe in the header switches the editor, catalog, quick guides and copied design brief. A language link takes precedence over a saved preference, followed by the first supported browser language and then German. An explicit selection is stored on your device when storage is available. Your names, project IDs and artwork remain unchanged. The selector also works in the offline studio. Developer documentation and technical file metadata use their source languages.

## $keytatou

| Skill guide | Try it in a chat |
|---|---|
| [Deutsch](references/skill-de.md) | Nutze $keytatou für „Jörg“ ohne Nummer. Setze zwei Fangzähne über das Ringloch. |
| [English](references/skill-en.md) | Use $keytatou for “Ivy” with no number. Place two fangs above the ring hole. |
| [Français](references/skill-fr.md) | Avec $keytatou, crée un motif pour « Éloïse » sans numéro. Place deux crocs au-dessus du trou de l’anneau. |
| [Svenska](references/skill-sv.md) | Använd $keytatou för ”Åsa” utan nummer. Placera två huggtänder ovanför hålet för nyckelringen. |
| [Español](references/skill-es.md) | Usa $keytatou para «Íñigo» sin número. Coloca dos colmillos por encima del orificio de la anilla. |

Use the same skill in Codex, ChatGPT, Claude and Claude Code. Write in your language or explicitly choose the reply language at any time. The skill follows your choice, then the Studio brief, then the conversation. A name never determines the language. Copied settings include `replyLanguage`. The project command accepts earlier settings, regional tags such as `fr-CA` and an explicit `--lang sv` override. Language changes leave the project bytes intact. The skill card is shared across languages. The guides, catalog search, Studio links and project handoff are localized. Low-level renderer diagnostics and technical references retain their source languages.

## Image tools

Open **Design with AI** in [Studio](https://firasenax.github.io/keytatou/?lang=en). Pick the destination and inspect the text before copying. The selection works in all five languages and in the offline file. Copying puts the brief on your clipboard. Pasting and submitting it in another app shares it with that service.

| Destination | How to use it |
|---|---|
| ChatGPT / Codex | Invoke `$keytatou` with the [skill](SKILL.md). A session with image generation can create custom artwork. The chat brief includes the exact labels and settings. |
| Claude | In **Plugins → Add → Upload plugin** (or [Customize → Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) in the previous interface), upload [keytatou.zip](https://github.com/FiraSenax/keytatou/releases/latest/download/keytatou.zip) and enable the skill where custom skills are available. Ask Claude to use KeyTatou. [Claude can analyze images](https://support.claude.com/en/articles/9002504-can-claude-produce-images), plan compositions and use the catalog. For a new painted illustration, use an authorized image generator or the separate image prompt. |
| Claude Code | Unzip the same archive under `~/.claude/skills/` so the guide is at `~/.claude/skills/keytatou/SKILL.md`. Invoke `/keytatou`. [Personal skills](https://code.claude.com/docs/en/skills) can also link to an existing local installation. Node 22+ supports catalog projects and prompts. |
| Image model | Paste the art prompt directly into a tool such as [GPT Image](https://developers.openai.com/api/docs/guides/image-generation) or [Gemini 3 Pro Image](https://ai.google.dev/gemini-api/docs/image-generation). Choose a model that accepts your reference when doing edits. Save the returned file and import it via **Your artwork**. No skill is required in that tool. |

The image prompt uses the dimensions of the selected hardware profile. Background prompts omit names from settings, numbering and attached images. They include the text you type. With one UV label you can explicitly choose **Lettering with my name** to copy the full label for a tool that supports transparent PNG output. Check the spelling and import the result via **Import lettering**. In laser mode the prompt describes a monochrome silhouette. The Studio applies the physical mask. Always inspect the preview and do the fit check on the real key.

The skill checks available tools. Without an image generator it can prepare a catalog design and a localized prompt via `node scripts/image-brief.mjs --config settings.json`. The [image tool guide](references/image-tools.md) covers reference editing, handling names and the return path. The editor contains no cloud model, vendor API client or API key fields. The Studio download and the skill each carry a [build attestation](docs/deployment.md#verify-release-downloads) from version 0.7.0 onward.

## The collection

- **138 UV styles** combine 44 AI illustrations, 44 hand-drawn graphic designs and 50 procedural classics. Browse florals, nocturnal wildlife, vampire imagery, metal, club culture, landscapes and materials.
- **44 engraving designs** use solid silhouettes, including one plain background for lettering alone. The laser workspace hides color, white underbase and varnish. Import your own image for threshold or dithering. “Platzierung” shows the voids, “Laserdatei” shows the exact black and white output. White stays protected under inversion.
- **Names are unnumbered by default.** A literal label such as `Mira #2`, a sequence or a list of names can be rendered in batches. Atelier Pinsel is a custom brush alphabet shared across platforms. For a bespoke wordmark, import a transparent PNG and check its spelling. The wordmark belongs to a single complete label. Changing that label removes the binding.
- **Production files** measure 32 × 17 mm or 1512 × 803 pixels with 1200 dpi. UV can include white underbase and name-only or full varnish. The browser SVG embeds the preview raster. The CLI retains vector contours where the source consists of paths. Generated paintings and PNG wordmarks remain raster images. Fit is checked against the actual device.

## Arrange a design

Drag the name directly on the preview. Drag its corner handle or use the **Lettering size** slider below the name field to resize it. **Center** returns it to the lettering area for the selected side and model, keeping its current size and angle.

Choose **Arrange** to position the artwork, lettering and symbol independently. Drag a layer or rotate and scale it with the corner handle. Enter precise values in mm, percent and degrees. The **Symbol gallery** contains 43 drawings. When changing process, an untouched engraving follows the UV design. Manually chosen designs stay with each process for the session. Undo and redo work within the current arrangement. Arrow keys move 0.1 mm, Shift and an arrow move 1 mm. Start with a built-in symbol or add a PNG, JPEG or WebP. The default symbol sits below the ring hole. The preview warns about potential cropping of lettering and symbols. Review every label in a batch. Projects include the active process, positions and imported symbol. Old projects open with their original layout.

In UV mode **Sticker** provides artwork and cut paths for the current profile. The SVG has Print and Cut layers. Hide Cut when printing. In the ZIP, print the PNG and use cut.svg for cutting. The size is 32 × 17 mm with no bleed. Test a sample first. **Compare photo** places your photo beside the draft and clears it when closed. A photo cannot confirm the fit. The optional comparison PNG includes the photo and any visible contour. Photos stay in memory on the device and are excluded from Studio projects, chat briefs and production exports. Sticker contours follow the project clearances. Check the material and alignment on your own hardware, especially the narrow strip next to the Bio LEDs.

For an annotated preview from a Studio project use `node scripts/studio-preview.mjs --lang en --project /path/to/project.json --out /path/to/preview.png` with Chrome or Playwright Chromium and the development dependency `playwright-core`. It renders the first label with the offline browser renderer. See [Studio tools](references/skill-tools.md#composition) for layer settings and the distinction between a proof and production artwork.

## Codex und ChatGPT

1. Wähle im [Studio](https://firasenax.github.io/keytatou/) ein Profil und trage die Beschriftung ein. Öffne **Mit KI gestalten**. Beschreibe deinen Wunsch und prüfe den kopierbaren Auftrag. Er enthält die Namen und Einstellungen. Du entscheidest, in welchem Chat du ihn absendest.
2. Verwende den [Skill](SKILL.md) mit `$keytatou` im Chat. Eine Bildreferenz kannst du dort separat anhängen. Der Skill nutzt bei Bedarf das Bildwerkzeug des Chats, soweit verfügbar. Für eine besondere Handschrift kann er ein einzelnes Wortbild auf transparentem Grund erzeugen. Prüfe die Schreibweise selbst.
3. Mit Dateiausführung erhältst du ein Studio-Projekt. Öffne dessen JSON-Datei über **Öffnen**. Bei getrennten Bildern nutze **Eigenes Motiv** und **Eigenen Schriftzug laden**. Prüfe Ausrichtung und Passung an deinem Key.

Beispielauftrag

> Nutze $keytatou für „Lia“ ohne Nummer. Ich möchte Fangzähne auf rotem Samt und einen weißen Schriftzug mit hohem L. Halte die Zähne oberhalb des Ringlochs. Gib mir einen Entwurf für die scan-v2-Rückseite als Studio-Projekt.

Der statische Editor überträgt keine Aufträge an einen KI-Dienst. Der Katalog, die Pinselschrift und die Exporte funktionieren ohne Modellinstallation. **ComfyUI** ist unter „Optional auf dem eigenen Rechner“ verfügbar. [Einrichtung für lokale KI](docs/local-ai.md).

[Download des Skill-Pakets](https://github.com/FiraSenax/keytatou/releases/latest/download/keytatou.zip) · [Quellstand](SKILL.md)

Für Claude Code entpacke den Skill unter `~/.claude/skills/` und starte mit `/keytatou`. In Claude kannst du dasselbe ZIP über **Plugins → Add → Upload plugin** hochladen. Für ein einzelnes Bild wähle im Studio **Mit KI gestalten → Bildmodell**. Der Hintergrundauftrag übernimmt die Aussparungen. Den Namen setzt du im Studio.

Für eine lokale Codex-Installation entpacke den Skill-Ordner unter `~/.codex/skills/` und führe im Ordner `npm ci --omit=dev --ignore-scripts` aus. Für das reine Projektformat mit Katalogmotiven genügt Node ab Version 22. Bei einem Chat ohne Dateiausführung sind die getrennten Bilder der direkte Weg ins Studio. Eine Vorlage für eine lokale Übergabe mit einem eigenen Wortbild steht im [Skill](references/skill-de.md).

## Use the web studio

1. Pick a mood from the searchable library. Search terms such as digital rain, rave or urban pursuit lead to original styles.
2. Enter a name, choose an optional key number or series, and select the actual model and side.
3. Check any required geometry on your own key with the native-size calibration overlay.
4. Choose white-underbase/varnish masks for UV printing, or the optional monochrome laser mode.
5. Download the PNG, raster-backed SVG or full ZIP package. A multi-name batch uses the ZIP export.

New designs in the Studio start with the current `scan-v2` profile. The preview is available immediately; production export requires checking that profile on the actual key. Explicitly selected profiles and profiles in loaded projects are preserved. The CLI keeps `original-v1` as its compatibility default.

The print-file preview and exported pixels use the same renderer. The separate “Am Key” view is a schematic placement illustration. Project JSON files preserve the design and embedded artwork, but intentionally reset fit confirmations when opened. Local connection codes are never included in saved projects.

### Generate a background with local AI

Each user runs their own compatible ComfyUI installation and image model. Start the project's local bridge with:

```sh
npm run local
```

Open **Lokale KI** in the studio, use the displayed local address and enter the connection code printed in your terminal. Select an available model and describe the mood. The local model creates a background; the deterministic renderer adds the exact name and physical exclusions afterward.

No image model is bundled. Generation speed and quality depend on your model and hardware. The bridge supports its documented standard checkpoint workflow; arbitrary ComfyUI workflows are not implied. If a browser blocks a GitHub Pages page from reaching a loopback service, use the complete studio at the local bridge URL instead. See [the full local AI setup](docs/local-ai.md).

## Run it locally

### Requirements

- Node.js **22 or newer**.
- Python **3.11 or newer**, available as `python3`.
- The dependencies in [`package.json`](package.json) and [`requirements.txt`](requirements.txt).
- For external font outlines, an installed static TTF/OTF font containing the requested characters. The default discovery tries DejaVu Sans or Liberation Sans; use `--font` for another local font.
- A system HarfBuzz library for complex-script shaping. The fallback rejects unsupported shaping rather than substituting letters.

The following commands use a POSIX shell. They do not establish tested Windows support.

From your local clone of this repository:

```sh
npm ci --ignore-scripts
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install --require-hashes --only-binary=:all: -r requirements.txt

node scripts/render.cjs --help
```

Keep output jobs outside this repository/skill directory. Each render needs a fresh output directory.

### One name, no number

```sh
node scripts/render.cjs \
  --name 'Mira' \
  --style neon-bloom \
  --side back \
  --out-dir ../yubikey-jobs/mira-neon-01
```

### One chosen number

```sh
node scripts/render.cjs \
  --name 'Jonas' --number 2 \
  --style heavy-metal \
  --side back \
  --out-dir ../yubikey-jobs/jonas-metal-02
```

### A numbered series

```sh
node scripts/render.cjs \
  --name 'Robin' --count 3 \
  --style urban-hunt \
  --side back \
  --varnish name \
  --out-dir ../yubikey-jobs/robin-hunt-series
```

This creates `Robin #1`, `Robin #2` and `Robin #3`. Add `--number-start 4` to start at `#4` instead.

For multiple people, repeat `--name` or use a JSON array:

```sh
node scripts/render.cjs \
  --names-json '["Mira","Luca"]' --count 2 \
  --style rave-pulse \
  --side back \
  --out-dir ../yubikey-jobs/rave-series
```

Each person gets their own sequence beginning at `#1`. A job supports up to 100 generated labels. `--number` and `--count` cannot be combined. Without numbering flags, the exact supplied label remains unchanged; a literal `--name 'Mira #1'` is also supported. Quote labels containing spaces or `#` in the shell.

Automatic numbering requires the separate outlined text layer. It cannot change lettering already baked into a `--text-in-art` image.

## Choose a mood

Use `node scripts/styles.cjs --list` for the full 138-style catalog. The 44 illustrated plates use the `atelier-` prefix. The dual UV/laser silhouettes use `druck-`. The original 50 identifiers remain available. Two of them have new art, spider silk for `gothic-night` and paper folds for `ancient-runes`. Loading a saved project using these IDs will show the new artwork.

| Mood | Example style IDs |
| --- | --- |
| Tropical / colorful | `neon-bloom`, `liquid-color`, `pixel-garden` |
| Halloween / gothic | `halloween-haunt`, `pumpkin-patch`, `ghost-parade`, `gothic-night` |
| Heavy metal / industrial | `heavy-metal`, `molten-forge`, `industrial-steel`, `electric-storm` |
| Techno / rave | `rave-pulse`, `acid-wave`, `laser-tunnel`, `midnight-equalizer` |
| Digital / cyber | `digital-rain`, `glitch-signal`, `terminal-green`, `cyber-circuit` |
| Epic fantasy | `epic-realm`, `enchanted-forest`, `dragon-scale`, `ancient-runes` |
| Urban chase / survival | `urban-hunt`, `night-escape`, `pursuit-alert`, `jungle-survival` |
| Nature / landscapes | `ocean-depths`, `koi-current`, `sakura-mist`, `alpine-dawn` |
| Minimal / geometric | `noir-signature`, `deco-arcs`, `prism-fragments`, `contour-lines` |

```sh
node scripts/styles.cjs --list
node scripts/styles.cjs --gallery ../yubikey-jobs/style-studies.svg
```

The gallery shows artwork studies. It is not a sheet of print templates: final files receive the selected hardware masks and exact outlined text.

Colors resembling neon, metal or depth are printed visual effects. They do not imply fluorescent ink, metallic ink or a raised finish.

## Model profiles and fit

The project uses **32 × 17 mm print panels**, with the keyring on the left and connector on the right. When exactly upright, the panel is **17 × 32 mm**. Overall hardware dimensions, including the connector, are not the artwork size.

| Selection | Purpose | Production status |
| --- | --- | --- |
| `original-v1` + `standard` | Original 5C NFC project layout; CLI compatibility default | Back exported for ordinary scan alignment; front needs actual fit evidence |
| `scan-v2` + `standard` | Current Studio default; revised shared-body candidate with standard contact exclusion | Back and front require their own fit evidence |
| `scan-v2` + `bio` | Bio sensor, complete conducting bezel and both LED windows | Front requires actual Bio fit evidence; Bio cannot use `original-v1` |

These are fixed **project print contours and clearances**, not manufacturer-certified dielines. Selecting a profile does not certify every device with that model name. USB-A and USB-C variants can share a body profile only where the actual body and keyring fit have been established. A private fit record for one key does not approve every other key.

Generate a native-size front overlay before a first front job:

```sh
node scripts/calibrate_front.cjs \
  --geometry-profile scan-v2 \
  --front-profile standard \
  --out-dir ../yubikey-jobs/standard-fit-v2
```

Use `--front-profile bio` for a Bio. Import the exact overlay into the xTool scan at its native dimensions. Align by translation and rotation; check the body, hole, full contact or sensor/bezel, and LEDs together. Keep the original geometry unchanged.

Unconfirmed front renders produce review output. After actual fit is established, `--front-confirmed` enables that selected front's production layers. A `scan-v2` back separately uses `--geometry-confirmed`. These flags record a completed fit check; they do not measure or improve fit themselves. Keep evidence and confirmations in the private job folder.

The Bio name strip is only 1.9 mm thick. Long labels may become too small; the renderer checks its minimum text size rather than changing the holes or stretching the key.

See [model profiles](references/model-profiles.md), [scan-v2 details](references/scan-v2.md) and [xTool workflow](references/xtool-omni.md).

## Import the output

1. Check `manifest.json` for the chosen name, side, profile and physical size. CLI jobs additionally record `productionAllowed`; browser exports record the required fit confirmations and remain disabled until those checks are confirmed.
2. Inspect the final color PNG itself, including transparent exclusions and exact spelling.
3. Import the actual production file into xTool at **Width 32 mm / Height 17 mm** before rotation.
4. Align each newly placed or flipped key with the current scan.
5. Disable the colored calibration lines for the motif print. Keep functional exclusions clear on every ink layer.

White and varnish files specify ink coverage; they are not extra RGB pictures to stack as artwork. Fit evidence establishes the geometric alignment that was inspected. It does not establish ink adhesion or the outcome of an actual print.

## Development

```sh
npm test
```

The checks cover the fixed geometry, transparent exclusions, front/back confirmation rules, Unicode lettering and numbering behavior. See the scripts for the exact checks included in the current version.

Build the static site with `npm run build`. The files in `_site` include a SHA-256 manifest. See [Contributing](CONTRIBUTING.md) for browser and integrity tests and [deployment verification](docs/deployment.md) for independent checks.
The included GitHub Actions workflow verifies the project and deploys this directory
from `main`. In the repository's **Settings → Pages**, choose **GitHub Actions** as
the source. The build uses `GITHUB_REPOSITORY` to populate the source-code link and
never deploys the local AI server, model weights, connection codes or private jobs.
See [GitHub's Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

### Validation boundaries

The implementation has been checked with unit/integration tests and an actual
browser, including downloaded UV layers, binary laser exports and mobile layout.
The local AI tests use a mock ComfyUI backend: they verify requests, responses and
access boundaries, not a particular GPU or installed checkpoint. A physical ink
print or laser engraving is not established by these software checks.

Use neutral names in public examples. Keep scans, personal labels, customer jobs, private fit records and local font files outside the source tree. New artwork should remain independent of physical geometry.

## License and independence

The original code, documentation, procedural artwork and schematic masks are covered by the [MIT License](LICENSE). Dependencies and locally selected fonts retain their own licenses. The package does not bundle manufacturer photos, logos, commercial font files, franchise artwork, band logos or television-show graphics.

Theme requests are interpreted as broad moods and original visual motifs. Digital rain, epic fantasy and urban pursuit do not reproduce a film's characters, a fictional script or a show's branding. Generated or user-supplied artwork needs its own appropriate provenance; the repository's license does not automatically cover external inputs.

**Independent project.** YubiKey and xTool product names describe compatibility. This project is not affiliated with, sponsored by or endorsed by Yubico or xTool. See [rights and provenance](references/rights-and-provenance.md).

## Related projects

- [YubiKey Engraver](https://github.com/madeinoz67/yubikey-engraver): an MIT-licensed local browser editor with front/back artwork, engraving and full-color sticker/UV exports. Useful if you prefer manual visual editing.
- [YubiKeyStickers](https://github.com/peterwilli/YubiKeyStickers): templates and a workflow for custom YubiKey stickers; check its individual asset licenses before reuse.

This skill is an independent implementation focused on guided design, reproducible personalized batches and separate UV-print masks. No code or asset bundle from the projects above is included.
