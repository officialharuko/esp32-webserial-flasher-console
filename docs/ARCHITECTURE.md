# WebSerial Console Architecture

## Stream Pipeline

1. `navigator.serial.requestPort()` prompts the user to select a USB-UART bridge (`CP210x`, `CH340`, or native USB-CDC).
2. `port.readable` pipes through `TextDecoderStream` to render UTF-8 serial lines into `<pre id="terminal">`.
3. `port.writable.getWriter()` encodes outgoing commands with `TextEncoder` (`<cmd>\n`).
