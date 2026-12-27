# LuchLabs

Quellcode von [luchlabs.de](https://luchlabs.de): Projekte, Messungen und Recherchen,
gebaut mit [Astro](https://docs.astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

## Neues Projekt

Ordner `src/content/projekte/<name>/` mit `index.md` anlegen, Vorlage ist `frosch/`.
`<name>` wird zur URL `/projekte/<name>/`. Fotos liegen daneben und werden im Kopf eingetragen:

```yaml
cover: ./titelbild.jpg
coverAlt: Was auf dem Bild zu sehen ist
galerie:
  - { bild: ./aufbau.jpg, text: "Bildunterschrift" }
clips:
  - { video: ./clip.mp4, poster: ./clip.jpg, text: "Bildunterschrift" }
downloads:
  - { datei: /downloads/anleitung.pdf, text: "Bedienungsanleitung" }
```

Ohne `cover` zeigt die Karte die Bildmarke. Clips kurz halten: H.264-MP4, höchstens 720p, ohne Ton,
bis etwa 8 MB. Sie laden erst beim Abspielen.

Originale gehören nach `eingang/` (wird von Git ignoriert). Vor dem Einbinden verkleinern und
Metadaten entfernen, denn Handyaufnahmen enthalten oft den Standort.

`begonnen` sortiert die Projekte. Ist der Monat unklar, ersetzt `begonnenText: Anfang 2026` die Anzeige im Steckbrief.

Downloads liegen in `public/downloads/` und erscheinen im Steckbrief mit Format und Größe.

## Neuer Laborbericht

Ordner `src/content/labor/<name>/` mit `index.md` oder `index.mdx` anlegen:

```yaml
titel: Titel
kurz: Ein Satz für die Übersicht
datum: 2026-12-25
art: Messung            # Bauteil-Recherche, Messung, Notiz oder Anleitung
projekte: [otto-robot]  # erscheint automatisch auf der Projektseite
```

Diagramme aus CSV zeichnet in `.mdx`-Dateien die Komponente `src/components/Messkurve.astro`.

## Branding

- Farben, Schriften, Abstände: `src/styles/global.css`
- Logo: `src/components/Logo.astro`, `public/favicon.svg`, Exporte in `branding/`

## Veröffentlichung

`.github/workflows/website.yml` baut bei jedem Push und jede Nacht. Veröffentlicht wird
auf GitHub Pages, sobald die Repo-Variable `PAGES_AKTIV` auf `true` steht.
Vorher müssen Impressum und Datenschutzerklärung auf der Seite sein.

Optional lokal: `.env.example` nach `.env` kopieren und `GITHUB_TOKEN` eintragen (höheres API-Limit).
