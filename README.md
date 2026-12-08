# ESP32 WebSerial Console

A browser-based **ESP32 / Arduino serial monitor and telemetry terminal** built with **HTML5**, **CSS3**, **JavaScript (Web Serial API)**, and **Vite**, including an offline simulated telemetry stream for testing without hardware attached.


## Screenshot

![ESP32 WebSerial Console Screenshot](./docs/screenshot.png)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Hardware Bridge | Browser **Web Serial API** (`navigator.serial`) |
| UI & Styling | HTML5 + CSS3 Dark Terminal Layout |
| Logic | Vanilla JavaScript ES Modules (`TextDecoderStream`, `TextEncoder`) |
| Build Tool | Vite 6 |

## Features

- **Selectable Baud Rates**: `9600`, `115200`, `230400` (LiDAR), and `921600`
- **Live Command Terminal**: Send newline-terminated serial commands (`TX`) directly to connected ESP32 boards
- **Offline Demo Stream**: Simulates ESP-NOW RSSI & battery voltage telemetry frames
- **Log Export**: Download timestamped session logs as `.txt`

## Getting Started

```bash
npm install
npm run dev
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for Web Serial stream lifecycle notes.
