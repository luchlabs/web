---
titel: Salzlampe RGB
kurz: Eine Salzkristall-Lampe, die weiß, wann es dunkel wird – ESPHome, MQTT und openHAB 5.
repo: luchlabs/saltlamp
status: läuft
begonnen: 2026-10-25 # erstes Foto
cover: ./titelbild.jpg
coverAlt: Die Salzlampe in drei Farben nebeneinander, Magenta, Türkis und Grün
hardware: [ESP8266 NodeMCU, 23 RGB-LEDs]
software: [ESPHome, MQTT, openHAB 5, JavaScript-Regeln]
tags: [hausautomation, esphome, openhab]
clips:
  - { video: ./farbwechsel.mp4, poster: ./farbwechsel.jpg, text: "Farbwechsel: von Grün über Blau nach Violett" }
galerie: # TODO: die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
  - { bild: ./ausgangspunkt.jpg, text: "Der Ausgangspunkt: derselbe Salzkristall, noch mit herkömmlicher Fassung und Netzkabel" }
  - { bild: ./treiberplatine.jpg, text: "Die Treiberplatine auf Lochraster: drei Leistungstransistoren, Widerstände und Schraubklemmen" }
  - { bild: ./led-platinen.jpg, text: "Die beiden Platinen mit zusammen 23 RGB-LEDs" }
  - { bild: ./led-test.jpg, text: "Test auf der Werkbank: Treiberplatine und LEDs sind verbunden und leuchten blau" }
  - { bild: ./magenta.jpg, text: "Die fertige Lampe in Magenta" }
  - { bild: ./gruen.jpg, text: "Dieselbe Lampe in Grün" }
---

## Die Idee

Am Anfang stand eine Glühbirne: Der Ersatz für die alte Salzlampe war nicht verfügbar oder relativ teuer.
Und ehrlich gesagt war die Lampe auch etwas langweilig, denn sie konnte nur leuchten.

Mit RGB-LEDs und der Anbindung an MQTT kann sie auch Signale anzeigen. Da steckt noch einiges an Potenzial
für weitere Ideen.

## Worum es geht

Eine RGB-Salzlampe im Wohnzimmer, gesteuert über ESPHome und per MQTT mit
Home-Assistant-Discovery in openHAB 5 eingebunden. Die Logik steckt in JavaScript-Regeln.

## Verhalten

- **06:00–21:30:** Wird es im Raum dunkel, geht die Lampe an – mit langsamem Farbwechsel.
  Der Helligkeitssensor [„Frosch Wohnzimmer“](/projekte/frosch/) entscheidet, mit Hysterese, damit sie in der
  Dämmerung nicht flackert.
- **21:30–06:00:** Aus. Bei Bewegung leuchtet sie zwei Minuten als Nachtlicht.
