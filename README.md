# Avantiris

Website des Vereins Avantiris – Think Tank für KI und die Zukunft der Gesellschaft.
SvelteKit (statisch), Tailwind CSS. Alle Animationen sind reines CSS.

## Entwickeln

```sh
nix develop        # nur auf NixOS/Nix nötig: stellt node und typst bereit
npm install
npm run dev        # lokale Vorschau
npm run build      # statische Seite nach ./build
npm run check      # Typen prüfen
```

## Wo ist was

| Was                         | Wo                                                        |
| --------------------------- | --------------------------------------------------------- |
| Texte (Deutsch / Englisch)  | `src/lib/i18n/de.ts`, `src/lib/i18n/en.ts`                |
| Kontaktadresse, Sitz, Name  | `src/lib/site.ts`                                         |
| Domain, Suchmaschinen (SEO) | `src/lib/site.ts`, `src/lib/seo.ts`, `Seo.svelte`         |
| Aufbau der Seite            | `src/lib/components/Home.svelte`                          |
| Startbild                   | `src/lib/components/Hero.svelte`                          |
| Zeitstrahl                  | `src/lib/components/Epochs.svelte`                        |
| Arbeitsweise                | `src/lib/components/Approach.svelte`                      |
| Logo                        | `src/lib/components/Logo.svelte`, `static/logo.svg`       |
| Schrift, Textstile, Bewegung | `src/app.css`                                            |
| Statuten                    | `statuten/statuten.typ` → `npm run statuten`              |

Deutsch ist die Hauptsprache (`/`), Englisch liegt unter `/en/`. `en.ts` muss
dieselben Schlüssel haben wie `de.ts`; `npm run check` meldet, wenn etwas fehlt.

Die Website nutzt San Francisco (Apple-Geräte) bzw. Inter. Die Schrift Jost der Statuten steht unter der SIL Open Font License (`statuten/fonts/OFL.txt`).
