---
titel: Energy Monitor
kurz: Vier LED-Matrix-Zeilen zeigen Verbrauch, Netzbezug, Solarertrag und Batteriestand live aus MQTT.
repo: luchlabs/victron-nrg-monitor
status: läuft
begonnen: 2026-01-03
cover: ./titelbild.jpg
coverAlt: Zwei Seiten der Anzeige im Holzrahmen, links Haus 308 W und Netz 77 W, rechts DachPV 347 W und ExtPV 149 W
hardware: [ESP32, 4 LED-Matrix-Zeilen (MAX7219)]
software: [Arduino / C++, MD_Parola, PubSubClient, ArduinoJson, MQTT, openHAB 5]
tags: [hausautomation, energie, esp32]
galerie:
  - { bild: ./haus-und-netz.jpg, text: "Haus und Netz: Das Haus verbraucht 308 W, davon kommen 77 W aus dem Netz" }
  - { bild: ./solarertrag.jpg, text: "Solarertrag: 347 W vom Dach, 149 W von den Modulen an der Batterie" }
  - { bild: ./akku.jpg, text: "Akku: 30 % Ladestand, das Plus zeigt an, dass er gerade lädt" }
  - { bild: ./heute-und-gestern.jpg, text: "Strombezug aus dem Netz: heute bisher 4,2 kWh, gestern 10,6 kWh" }
---

## Immer im Blick: Warum der Energie-Monitor an der Wand mehr bringt als die App

Wer ein Haus mit Photovoltaik und Batterie betreibt, kennt das Dilemma: Irgendwo auf dem Display im Wechselrichter oder in der Smartphone-App wimmelt es von Werten – Einspeisung, Bezug, Batterieladung, Erzeugung. Alles da, alles wichtig. Und doch schaut man selten hin, weil man es erst aktiv heraussuchen muss.

Genau da setzt der Energie-Monitor an.

Er zeigt auf einen Blick, was gerade im Haus passiert: Wie viel Energie wird gerade verbraucht? Wie viel kommt von der PV-Anlage? Womit wird die Batterie geladen – oder entladen? Kein Scrollen, kein Umrechnen, kein „Warte mal, wo steht der kW-Peak-Wert?“ – einfach hinschauen und sofort wissen, wo man steht.

Ja, die Daten kann ich auch auf dem Handy abrufen. Die App funktioniert, die Cloud ist synchronisiert, die Kurven sehen beeindruckend aus. Aber dafür muss ich das Handy rausholen. Es liegt in der Hosentasche, im Ladekabel, im Rucksack – und ehrlich gesagt: Zwischen Wäsche falten, Kind abholen und dem Wocheneinkauf fällt mir dann meistens nicht mehr ein, mal kurz die Erzeugungsleistung zu prüfen.

Der Monitor an der Wand – oder im Schrank, wo die Technik eh steht – hat den entscheidenden Vorteil: Er ist immer da. Man schaut rüber, während man das Wasser ablässt oder den Kaffee macht, und sieht in Sekunden, ob die PV gerade mehr erzeugt, als das Haus verbraucht, oder ob gerade der Netzbezug hochgefahren ist. Die Werte sind keine Information, die man sich holen muss. Sie sind Information, die einem entgegentritt.

Und genau das macht den Unterschied. Ein Wert, den man nie sieht, nützt einem wenig – so schön das Dashboard auch aussieht. Ein Wert, der einfach da ist, prägt das eigene Energieverhalten, macht Effekte sichtbar und hält den Spieß, den man in PV und Speicher investiert hat, ständig im Bewusstsein.

Kurz: Die App ist schön zum Nachschauen. Der Monitor an der Wand ist schön zum Leben.

## Worum es geht

Ein ESP32 abonniert die Energiewerte des Hauses per MQTT und zeigt sie auf vier
LED-Matrix-Zeilen an. Alle fünf Sekunden wechselt die Seite:

1. **Haus und Netz:** Hausverbrauch und Netzleistung, negativ bedeutet Einspeisung
2. **Dach-PV und weitere Module:** Solarertrag vom Dach und der Module, die an der Batterie hängen
3. **Batterie und Bilanz:** Ladestand in Prozent und Batterieleistung, plus heißt laden, minus heißt entladen
4. **Heute und gestern:** Strombezug aus dem Netz in kWh

Fehlt ein Wert oder ist er veraltet, erscheinen drei Fragezeichen.

Ein Watchdog startet den ESP32 nach 30 Sekunden neu, falls das Programm hängen bleibt.
