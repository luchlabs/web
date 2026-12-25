---
titel: Wolkenpost – leuchtende Wolke für die Wand
kurz: Eine Wolke aus dem 3D-Drucker zeigt Uhrzeit, Wetter und Nachrichten und meldet sich bei amtlichen Warnungen.
repo: avenqo/wolkenpost
status: abgeschlossen
begonnen: 2026-11-29 # erste Fotos
cover: ./titelbild.jpg
coverAlt: Die Wolkenpost hängt an der Wand, zeigt 10:04 Uhr und leuchtet rundherum blau
hardware: [ESP32 DevKit, 4 × WS2812B 8×8, WS2812B-Streifen, 74AHCT125, AM312, GL5528, DS18B20, TTP223]
software: [Arduino / C++, OpenSCAD, KiCad, Open-Meteo, NINA, Telegram]
tags: [esp32, 3d-druck, led, wetter]
clips:
  - { video: ./anzeige-im-wechsel.mp4, poster: ./anzeige-im-wechsel.jpg, text: "Die Anzeige wechselt von selbst: Uhrzeit, Datum, Wetter, Tiefst- und Höchstwert, Raumtemperatur" }
  - { video: ./countdown-feuerwerk.mp4, poster: ./countdown-feuerwerk.jpg, text: "Ein Countdown läuft ab, danach folgen Feuerwerk und Gruß" }
galerie:
  - { bild: ./bewegungsmelder-am312.jpg, text: "Der Bewegungsmelder AM312 erkennt, ob jemand im Raum ist" }
  - { bild: ./module-in-der-front.jpg, text: "Die vier LED-Module liegen in der gedruckten Front" }
  - { bild: ./modultest.jpg, text: "Modultest: Jedes Modul zeigt seine Nummer in einer eigenen Farbe" }
  - { bild: ./testaufbau.jpg, text: "Testaufbau mit ESP32 und Lochrasterplatine, die Module sind mit Klammern befestigt" }
  - { bild: ./farbabgleich.jpg, text: "Weiß ist nicht gleich Weiß: Die Module weichen voneinander ab, die Firmware gleicht das aus" }
  - { bild: ./innenleben.jpg, text: "Fertig verdrahtet: ESP32 unten, Lochrasterplatine links, zwei Aufhängungen für die Wand" }
  - { bild: ./rueckdeckel.jpg, text: "Der Rückdeckel mit Lüftungsschlitzen" }
  - { bild: ./halo-streifen.jpg, text: "Der LED-Streifen für den Halo läuft außen um den Sockel" }
  - { bild: ./wetteranzeige.jpg, text: "Regen: Der Halo leuchtet blau, daneben Tiefst- und Höchstwert des Tages" }
  - { bild: ./update.jpg, text: "Ein Update kommt über WLAN, der Balken zeigt den Fortschritt" }
---

## Die Idee

Die Wolkenpost ist ein persönliches Geschenk. Sie soll sicherstellen, „dass man in Verbindung bleibt“.

## Worum es geht

Die Wolkenpost hängt an der Wand und zeigt Uhrzeit, Datum, Wetter und Raumtemperatur. Dafür hat sie eine
Anzeige aus 32 × 8 LEDs. Rundherum sitzen 26 weitere LEDs, der Halo. Er zeigt mit seiner Farbe das Wetter an.

Ein Bewegungsmelder schaltet die Anzeige ein, wenn jemand im Raum ist. Nach zehn Minuten ohne Bewegung
geht sie wieder aus. Die Helligkeit passt sich dem Raumlicht an.

Für Uhrzeit, Wetter, Warnungen und Telegram-Nachrichten genügt WLAN. Geburtstage und Schlagzeilen
kommen von einem Server.

Die Wolkenpost ist fertig. Für das nächste Release sind Verbesserungen an der Mechanik geplant.

## Wann sie sich meldet

| Anlass | Was passiert |
|---|---|
| Amtliche Warnung (NINA) | Der Text läuft durch, der Halo leuchtet in der Warnfarbe |
| Nachricht über Telegram | Der Text läuft durch, der Halo atmet grün |
| Countdown | Etwa stündlich ein Hinweis, bei null ein Gruß mit Feuerwerk |
| Silvester | Countdown in der letzten Minute, um Mitternacht Feuerwerk |

Bedient wird sie über einen Ring auf der Front. Ein kurzes Antippen genügt, um eine Meldung zu bestätigen.
Alles Weitere steht auf einer Einstellungsseite, die die Wolke selbst im WLAN bereitstellt.

## Aufbau

- **Gehäuse:** Front, Sockel, Lichtgitter und Klammern kommen aus dem 3D-Drucker. Die Front ist 388 mm breit
  und wird an einem Stück gedruckt.
- **Anzeige:** Die LEDs leuchten durch ein 0,8 mm dünnes weißes Fenster. Ein graues Gitter trennt die Pixel.
- **Steuerung:** Ein ESP32 steuert Anzeige und Halo über einen Pegelwandler (74AHCT125).
- **Strom:** Die LEDs haben ein eigenes 5-V-Netzteil. Die Firmware begrenzt ihren Strom auf 3 A.
- **Updates:** Neue Firmware kommt signiert über GitHub und wird erst auf Knopfdruck installiert.

Schaltplan, Druckdateien, Firmware und Bedienungsanleitung liegen im [Repository](https://github.com/avenqo/wolkenpost).
