---
titel: Otto – der Gartenroboter
kurz: Vom WLAN-ferngesteuerten Fahrgestell zum autonomen, sensorreichen Gartenroboter.
repo: luchlabs/otto-robot
status: in Arbeit
begonnen: 2026-09-18 # erster Commit im Repo – bitte prüfen
hardware: [Jetson Orin Nano, RP2040, 360°-dToF-LiDAR, L298N, USB-Kamera]
software: [C++ / arduino-pico, Python, Flutter]
tags: [robotik, jetson, lidar, sensorik]
galerie: [] # TODO: Fotos hier, die Geschichte dahinter (Idee, Umwege, Erkenntnisse) in den Text
---

## Worum es geht

Otto hat als simples, per WLAN ferngesteuertes RC-Fahrgestell angefangen. Inzwischen
wird daraus ein Roboter, der sich selbstständig im Garten bewegen, ihn kartieren und
irgendwann Tiere erkennen soll.

## Architektur: Gehirn und Rückenmark

Otto ist zweigeteilt:

- **Brain – Jetson Orin Nano:** Wahrnehmung, Navigation und KI. Hier hängen LiDAR und Kamera.
- **Spine – RP2040:** Echtzeit-Motorsteuerung und alles im Nahbereich: Kompass, GPS,
  Präsenzradar, Regen-, Licht- und Vibrationssensor, zwei runde Displays, ein Kopf-Servo.

Beide sprechen ein einfaches zeilenbasiertes Protokoll über die serielle Schnittstelle.
Bleiben Fahrbefehle aus, stoppt ein Watchdog die Motoren nach 500 ms; ein Hardware-Watchdog
greift nach einer Sekunde.

## Stand

| Funktion | Stand |
|---|---|
| Manuelles Fahren per App | ✅ läuft |
| LiDAR und Sensorik | 🔧 in Arbeit |
| Autonome Navigation, Gartenkarte, Tiererkennung | 📋 geplant |
