# yb-portfolio

Persönliches Portfolio von Yanick Basler – gebaut mit [Astro](https://astro.build), gehostet auf GitHub Pages.

## Lokal starten

```bash
npm install
npm run dev      # Vorschau mit Live-Reload auf http://localhost:4321/yb-portfolio/
npm run build    # fertige Seite nach dist/
```

## Inhalte pflegen

| Was | Wo |
|---|---|
| Name, Einleitung, Über mich, Kenntnisse, Kontakt | `src/data/site.ts` |
| Projekte (eine Datei pro Projekt) | `src/content/projects/*.md` |
| Werdegang (eine Datei pro Station) | `src/content/experience/*.md` |
| Porträt | `public/portrait/` + Einstellungen in `src/data/site.ts` → `portrait` |

Neues Projekt: Datei in `src/content/projects/` anlegen (Vorlage: eine bestehende kopieren), `order` setzen, pushen. Fehlt ein Pflichtfeld, bricht der Build mit einer Meldung ab.

### Porträt

- Freigestelltes PNG (transparenter Hintergrund): `mode: 'cutout'`
- Normales Foto: `mode: 'frame'`
- `scale`, `x`, `y` verschieben und vergrössern die Person, falls nötig.

## Veröffentlichen

Jeder Push auf `main` baut und veröffentlicht die Seite automatisch (`.github/workflows/deploy.yml`).
Einmalig in den Repo-Einstellungen unter **Pages → Source** „GitHub Actions“ wählen.
Für GitHub Pages im Gratis-Plan muss das Repo öffentlich sein.

## Aufbau

- `src/components/` – Abschnitte der Seite (Hero, About, Experience, Projects, Skills, Contact) und Hintergrund
- `src/scripts/effects.ts` – Netzwerk-Hintergrund, Parallax, fliessende Übergänge
- `src/styles/global.css` – Farben und Layout (Variablen oben in `:root`)
