---
titel: Wolkenpost – leuchtende Wolke für die Wand
kurz: Eine Wolke aus dem 3D-Drucker zeigt Uhrzeit, Wetter und persönliche Nachrichten und meldet sich bei amtlichen Warnungen.
repo: luchlabs/wolkenpost
status: läuft
begonnen: 2026-11-29 # erste Fotos
cover: ./titelbild.jpg
coverAlt: Die Wolkenpost hängt an der Wand, zeigt 10:04 Uhr und leuchtet rundherum blau
hardware: [ESP32 DevKit, 4 × WS2812B 8×8, WS2812B-Streifen, 74AHCT125, AM312, GL5528, DS18B20, TTP223]
software: [Arduino / C++, OpenSCAD, KiCad, Open-Meteo, NINA, Telegram]
tags: [esp32, 3d-druck, led, wetter]
downloads:
  - { datei: /downloads/wolkenpost-bedienungsanleitung.pdf, text: "Bedienungsanleitung" }
clips:
  - { video: ./anzeige-im-wechsel.mp4, poster: ./anzeige-im-wechsel.jpg, text: "Die Anzeige wechselt von selbst: Uhrzeit, Datum, Wetter, Tiefst- und Höchstwert, Raumtemperatur" }
  - { video: ./countdown-feuerwerk.mp4, poster: ./countdown-feuerwerk.jpg, text: "Ein Countdown läuft ab, danach folgen Feuerwerk und Gruß" }
galerie:
  - { bild: ./module-in-der-front.jpg, text: "Die vier LED-Module liegen in der gedruckten Front" }
  - { bild: ./testaufbau.jpg, text: "Testaufbau mit ESP32 und Lochrasterplatine, die Module sind mit Klammern befestigt" }
  - { bild: ./bewegungsmelder-am312.jpg, text: "Der Bewegungsmelder AM312 erkennt, ob jemand im Raum ist; wenn nicht, schaltet die Anzeige nach einer Weile ab" }
  - { bild: ./innenleben.jpg, text: "Fertig verdrahtet: ESP32 oben, Lochrasterplatine rechts, zwei Aufhängungen für die Wand" }
  - { bild: ./modultest.jpg, text: "Modultest: Jedes Modul zeigt seine Nummer in einer eigenen Farbe" }
  - { bild: ./farbabgleich.jpg, text: "Weiß ist nicht gleich Weiß: Die Module weichen voneinander ab, die Firmware kann das ausgleichen" }
  - { bild: ./rueckdeckel.jpg, text: "Der Rückdeckel mit Lüftungsschlitzen" }
  - { bild: ./halo-streifen.jpg, text: "Der LED-Streifen für den Halo läuft außen um den Sockel" }
  - { bild: ./wetteranzeige.jpg, text: "Regen: Der Halo leuchtet blau, daneben Tiefst- und Höchstwert des Tages" }
  - { bild: ./update.jpg, text: "Ein Update kommt über WLAN, der Balken zeigt den Fortschritt" }
  - { bild: ./weboberflaeche.png, text: "Die Einstellungsseite im Browser: Status, Firmware und Reiter für alle Einstellungen" }
---

## Die Idee

Die Wolkenpost zeigt die Zeit, das Wetter und liebe Grüße. Sie ist ein persönliches Geschenk, damit man in Verbindung bleibt.

## Worum es geht

Die Wolkenpost hängt an der Wand und zeigt Uhrzeit, Datum, Wetter und Raumtemperatur. Dafür hat sie eine
Anzeige aus 32 × 8 LEDs. Rundherum sitzen 26 weitere LEDs, der Halo. Er zeigt mit seiner Farbe das Wetter an.

Ein Bewegungsmelder schaltet die Anzeige ein, wenn jemand im Raum ist. Nach zehn Minuten ohne Bewegung
geht sie wieder aus. Die Helligkeit passt sich dem Raumlicht an.

Für Uhrzeit, Wetter und Warnungen genügt WLAN. Persönliche Nachrichten und Ereignisse schickt man der Wolke über Telegram.

Die Wolkenpost ist fertig. Für das nächste Release sind Verbesserungen an der Mechanik geplant.

## Wann sie sich meldet

| Anlass | Was passiert |
|---|---|
| Amtliche Warnung (NINA) | Der Text läuft durch, der Halo leuchtet in der Warnfarbe |
| Persönliche Nachricht über Telegram | Der Text läuft durch, der Halo atmet grün |
| Ereignisse  | Bspw. ein Geburtstag oder ein Feiertag: etwa stündlich erscheint ein Hinweis (Countdown), bei null ein Gruß mit Feuerwerk |
| Silvester | Countdown in der letzten Minute, um Mitternacht Feuerwerk |
| Raum wird nach längerer Zeit betreten | Ein Begrüßungstext wird angezeigt |

Bedient wird sie über einen Ring auf der Front. Ein kurzes Antippen genügt, um eine Meldung zu bestätigen.
Alles Weitere steht auf einer Einstellungsseite, die die Wolke selbst im WLAN bereitstellt.

## Konfigurierbar
Die Wolkenpost verfügt über einen eigenen Webserver, über den der Anwender viele Funktionen, Farben und Zeiten selber einstellen und anpassen kann.

## Aufbau

- **Gehäuse:** Front, Sockel, Lichtgitter und Klammern kommen aus dem 3D-Drucker. Die Front ist 388 mm breit
  und wird an einem Stück gedruckt.
- **Anzeige:** Die LEDs leuchten durch ein 0,8 mm dünnes weißes Fenster. Ein graues Gitter trennt die Pixel.
- **Steuerung:** Ein ESP32 steuert Anzeige und Halo über einen Pegelwandler (74AHCT125).
- **Strom:** Es genügt ein 5-V-Netzteil (2A). Die Firmware begrenzt ihren Strom ebenfalls.
- **Updates:** Neue Firmware kommt signiert über GitHub und wird erst auf Knopfdruck installiert.

Schaltplan, Druckdateien, Firmware und Bedienungsanleitung liegen im [Repository](https://github.com/luchlabs/wolkenpost).
