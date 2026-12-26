---
titel: Salzlampe RGB
kurz: Eine Salzkristall-Lampe, die weiß, wann es dunkel wird – ESPHome, MQTT und openHAB 5.
repo: avenqo/saltlamp
status: läuft
begonnen: 2026-11-08 # erster Commit im Repo – bitte prüfen
cover: ./titelbild.jpg
coverAlt: Die Salzlampe in drei Farben nebeneinander, Magenta, Türkis und Grün
hardware: [ESP8266 NodeMCU, 23 RGB-LEDs]
software: [ESPHome, MQTT, openHAB 5, JavaScript-Regeln]
tags: [hausautomation, esphome, openhab]
clips:
  - { video: ./farbwechsel.mp4, poster: ./farbwechsel.jpg, text: "Farbwechsel: von Grün über Blau nach Violett" }
galerie: # TODO: die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
  - { bild: ./ausgangspunkt.jpg, text: "Ein Salzkristall mit herkömmlicher Lampenfassung und Netzkabel" }
  - { bild: ./treiberplatine.jpg, text: "Die Treiberplatine auf Lochraster: drei Leistungstransistoren, Widerstände und Schraubklemmen" }
  - { bild: ./led-platinen.jpg, text: "Die beiden Platinen mit zusammen 23 RGB-LEDs" }
  - { bild: ./led-test.jpg, text: "Test auf der Werkbank: Treiberplatine und LEDs sind verbunden und leuchten blau" }
  - { bild: ./magenta.jpg, text: "Die fertige Lampe in Magenta" }
  - { bild: ./gruen.jpg, text: "Dieselbe Lampe in Grün" }
---

## Worum es geht

Eine RGB-Salzlampe im Wohnzimmer, gesteuert über ESPHome und per MQTT mit
Home-Assistant-Discovery in openHAB 5 eingebunden. Die Logik steckt in JavaScript-Regeln.

## Verhalten

- **06:00–21:30:** Wird es im Raum dunkel, geht die Lampe an – mit langsamem Farbwechsel.
  Der Helligkeitssensor [„Frosch Wohnzimmer“](/projekte/frosch/) entscheidet, mit Hysterese, damit sie in der
  Dämmerung nicht flackert.
- **21:30–06:00:** Aus. Bei Bewegung leuchtet sie zwei Minuten als Nachtlicht.
