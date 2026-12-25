---
titel: Salzlampe RGB
kurz: Eine Salzkristall-Lampe, die weiß, wann es dunkel wird – ESPHome, MQTT und openHAB 5.
repo: avenqo/saltlamp
status: läuft
begonnen: 2026-11-08 # erster Commit im Repo – bitte prüfen
hardware: [ESP8266 NodeMCU, 23 RGB-LEDs]
software: [ESPHome, MQTT, openHAB 5, JavaScript-Regeln]
tags: [hausautomation, esphome, openhab]
galerie: [] # TODO: Fotos hier, die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
---

## Worum es geht

Eine RGB-Salzlampe im Wohnzimmer, gesteuert über ESPHome und per MQTT mit
Home-Assistant-Discovery in openHAB 5 eingebunden. Die Logik steckt in JavaScript-Regeln.

## Verhalten

- **06:00–21:30:** Wird es im Raum dunkel, geht die Lampe an – mit langsamem Farbwechsel.
  Der Helligkeitssensor [„Frosch Wohnzimmer“](/projekte/frosch/) entscheidet, mit Hysterese, damit sie in der
  Dämmerung nicht flackert.
- **21:30–06:00:** Aus. Bei Bewegung leuchtet sie zwei Minuten als Nachtlicht.
