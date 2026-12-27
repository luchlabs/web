---
titel: PöNG 32x32
kurz: Zwei Schläger, ein Ball und 1024 bunte LEDs. Ein selbst gebautes Spiel mit Joysticks, Geräuschen und Feuerwerk.
repo: luchlabs/poeng_32x32
status: läuft
begonnen: 2026-01-01 # nur für die Sortierung
begonnenText: Anfang 2026
cover: ./titelbild.jpg
coverAlt: Nahaufnahme der Spielfläche, der grüne Ball trifft den roten Schläger, darüber steht 3:4
hardware: [ESP32, 16 NeoPixel-Module 8×8, MAX7219-Anzeige, LCD 1602, 2 Joysticks KY-023, Drehgeber KY-040, DFPlayer Mini]
software: [Arduino / C++]
tags: [spiel, esp32, neopixel, 3d-druck]
clips:
  - { video: ./start-und-demo.mp4, poster: ./start-und-demo.jpg, text: "Nach dem Einschalten beginnt der Demo-Modus, das Gerät spielt gegen sich selbst" }
  - { video: ./tor-im-demomodus.mp4, poster: ./tor-im-demomodus.jpg, text: "Ein Tor im Demo-Modus, danach geht es mit 0:1 weiter" }
galerie:
  - { bild: ./spielgeraet.jpg, text: "Das Spielgerät mit Spielstand, 32×32-Matrix, Standfüßen und zwei Joysticks" }
  - { bild: ./joysticks.jpg, text: "Die Joysticks stecken in gedruckten Gehäusen und hängen an Ethernet-Patchkabeln" }
  - { bild: ./tor.jpg, text: "Tor: Der Ball ist am rechten Schläger vorbei" }
  - { bild: ./rueckseite.jpg, text: "Auf der Rückseite sitzen LCD und Drehknopf" }
  - { bild: ./menue.jpg, text: "Das Menü auf dem LCD, hier steht der Modus auf Demo" }
  - { bild: ./mittellinie.jpg, text: "Stand vom September 2026: mit Mittellinie und größerem Ball" }
---

## Die Idee

Erntefest 2025 in Kremmen: Das Repair Café hat einen eigenen Stand, mit ein paar Spielen für Kinder.
Da kam mir die Idee: Fürs nächste Jahr baue ich etwas mit richtig viel Elektronik.

Es sollte blinken und funkeln, Kinder neugierig machen und den Spieltrieb wecken, den wir Großen ja auch
noch haben. Die Vorlage war schnell gefunden: der Atari-Klassiker Pong und sein Nachbau aus der DDR.
Das Ziel stand damit auch fest: Premiere beim Erntefest 2026.

## So wird gespielt

Jeder schnappt sich einen Joystick, dann heißt es 3-2-1 und der Ball ist unterwegs. Je länger der
Ballwechsel dauert, desto schneller wird er. Wohin der Ball fliegt, hängt davon ab, wo er den Schläger trifft.

Geht er vorbei, leuchtet oben „TOOOR!“ auf. Wer zuerst 3, 5 oder 10 Punkte hat, gewinnt und bekommt
ein Feuerwerk. Und wenn gerade keiner mitspielen mag: Nach dem Einschalten spielt das Gerät einfach
gegen sich selbst.

## An den Knöpfen drehen

Hinten sitzen ein kleines Display und ein Drehknopf. Damit lassen sich Modus, Tempo,
Beschleunigung, Siegpunkte, Farbe, Helligkeit und Lautstärke verstellen.

## Was drinsteckt

- **Spielfeld:** 16 NeoPixel-Module mit je 8 × 8 LEDs. Das Kommando hat ein ESP32.
- **Joysticks:** Sie hängen an ganz normalen Ethernet-Patchkabeln.
- **Gehäuse:** Rahmen, Standfüße und Joystick-Gehäuse kommen aus dem 3D-Drucker.
- **Ton:** Ein DFPlayer Mini spielt die Geräusche von einer SD-Karte. Die Dateien liegen aus Lizenzgründen
  nicht im Repository.
- **Noch offen:** Ein SD-Kartenleser für Grafiken ist schon eingebaut, kann aber noch nichts.

Gedacht ist das Ganze als Plattform. Auf 32 × 32 LEDs passen auch noch andere Spiele.

## Die Premiere

Im September 2026 war es so weit: Premiere beim Erntefest in Kremmen. Das Wetter war schlecht, die Laune nicht.
Viele Kinder hatten ganz offensichtlich ordentlich Spaß, und so mancher Elternteil auch. Es gab sogar den
einen oder anderen Wiederholungstäter.

<small>Pong ist eine Marke von Atari. PöNG 32x32 ist ein privates Bastelprojekt und hat mit Atari nichts zu tun.</small>
