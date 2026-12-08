# ESP32 WebSerial Console

A browser-based **ESP32 / Arduino serial monitor and telemetry terminal** built with **HTML5**, **CSS3**, **JavaScript (Web Serial API)**, and **Vite**, including an offline simulated telemetry stream for testing without hardware attached.

## Screenshot & UI Walkthrough

![ESP32 WebSerial Console Screenshot](./docs/screenshot.png)

- **Baud Rate & Connection Toolbar**: Select standard embedded baud rates (`9600`, `115200`, `230400` for LiDAR, `921600`), connect to a USB-UART port via **Connect USB** (Chrome/Edge), or test without hardware using **Run Demo Stream**.
- **Timestamped Serial Terminal**: Displays incoming `[RX]`, simulated `[SIM]`, outgoing `[TX]`, and system `[SYS]` lines with auto-scroll and line counting.
- **Command Input & Log Export**: Send newline-terminated commands to your microcontroller or export the full console session as a `.txt` log file.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Hardware Bridge | Browser **Web Serial API** (`navigator.serial`) |
| UI & Styling | HTML5 + CSS3 Dark Terminal Layout |
| Logic | Vanilla JavaScript ES Modules (`TextDecoderStream`, `TextEncoder`) |
| Build Tool | Vite 6 |

## Getting Started

```bash
npm install
npm run dev
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for Web Serial stream lifecycle notes.
