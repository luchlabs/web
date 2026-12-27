---
titel: Energy Monitor
kurz: Vier LED-Matrix-Zeilen zeigen Verbrauch, Netzbezug, Solarertrag und Batteriestand live aus MQTT.
repo: luchlabs/victron-nrg-monitor
status: läuft # bitte prüfen
begonnen: 2026-01-03 # erster Commit im Repo – bitte prüfen
hardware: [ESP32, 4 LED-Matrix-Zeilen (MAX7219)]
software: [Arduino / C++, MD_Parola, PubSubClient, ArduinoJson, MQTT, openHAB 5]
tags: [hausautomation, energie, esp32]
galerie: [] # TODO: Fotos hier, die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
---

## Worum es geht

Ein ESP32 abonniert die Energiewerte des Hauses per MQTT und zeigt sie auf vier
LED-Matrix-Zeilen an. Alle fünf Sekunden wechselt die Seite:

1. **Haus und Netz:** Hausverbrauch und Netzleistung, negativ bedeutet Einspeisung
2. **Dach-PV und weitere Module:** Solarertrag vom Dach und der Module, die an der Batterie hängen
3. **Batterie und Bilanz:** Ladestand in Prozent und Batterieleistung, plus heißt laden, minus heißt entladen
4. **Heute und gestern:** Strombezug aus dem Netz in kWh

Fehlt ein Wert oder ist er veraltet, erscheinen drei Fragezeichen.

Ein Watchdog startet den ESP32 nach 30 Sekunden neu, falls das Programm hängen bleibt.
