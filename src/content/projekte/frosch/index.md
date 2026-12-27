---
titel: Frosch – Wetter- und Umweltsensoren
kurz: Zwei Sensorknoten auf ESPHome-Basis messen Wetter, Luft und Licht und melden alles per MQTT.
repo: luchlabs/frosch
status: in Arbeit
begonnen: 2026-10-17 # erster Commit im Repo – bitte prüfen
hardware: [ESP8266 NodeMCU, BMP280 / BME280, SPS30, ADS1115, MQ-2, HC-SR501]
software: [ESPHome, MQTT]
tags: [hausautomation, esphome, sensorik]
galerie: [] # TODO: Fotos hier, die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
---

## Worum es geht

Frosch ist eine Reihe von Sensorknoten für drinnen und draußen. Alle hängen im selben WLAN,
laufen mit ESPHome und senden ihre Werte an einen MQTT-Server.

## Die Knoten

| Knoten | Misst |
|---|---|
| Wohnzimmer | Temperatur, Luftdruck, Helligkeit, Gas (MQ-2), Bewegung |
| Norden (außen) | Temperatur, Luftfeuchtigkeit, Luftdruck, Feinstaub (SPS30), Regen, Tageslicht, Bewegung |

Der Helligkeitswert aus dem Wohnzimmer steuert auch die [Salzlampe](/projekte/saltlamp/).
