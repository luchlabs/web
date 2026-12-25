---
titel: Energy Monitor
kurz: Vier LED-Matrix-Zeilen zeigen Verbrauch, Strompreis, Solarertrag und Batteriestand live aus MQTT.
repo: avenqo/energy-monitor
status: läuft # bitte prüfen
begonnen: 2026-01-03 # erster Commit im Repo – bitte prüfen
hardware: [ESP32, 4 LED-Matrix-Zeilen (MAX7219)]
software: [Arduino / C++, MD_Parola, PubSubClient, MQTT]
tags: [hausautomation, energie, esp32]
galerie: [] # TODO: Fotos hier, die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
---

## Worum es geht

Ein ESP32 abonniert die Energiewerte des Hauses per MQTT und zeigt sie auf vier
LED-Matrix-Zeilen an. Alle fünf Sekunden wechselt die Seite:

1. **Energie und Preis:** Hausverbrauch und aktueller Tibber-Strompreis in Cent
2. **Tibber und Dach-PV:** Leistung laut Tibber Pulse und Solarertrag vom Dach
3. **Batterie und Victron:** Ladestand in Prozent und Leistung des Victron-Systems

Ein Watchdog startet den ESP32 nach 30 Sekunden neu, falls das Programm hängen bleibt.
