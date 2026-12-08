const terminal = document.getElementById("terminal");
const statusText = document.getElementById("statusText");
const lineCount = document.getElementById("lineCount");
const baudSelect = document.getElementById("baudSelect");
const connectBtn = document.getElementById("connectBtn");
const simBtn = document.getElementById("simBtn");
const exportBtn = document.getElementById("exportBtn");
const clearBtn = document.getElementById("clearBtn");
const cmdForm = document.getElementById("cmdForm");
const cmdInput = document.getElementById("cmdInput");

let port = null;
let writer = null;
let simTimer = null;
const logLines = [];

function appendLine(text, source = "RX") {
  const ts = new Date().toLocaleTimeString();
  const entry = `[${ts}] [${source}] ${text}`;
  logLines.push(entry);
  terminal.textContent += `${entry}\n`;
  terminal.scrollTop = terminal.scrollHeight;
  lineCount.textContent = String(logLines.length);
}

async function connectSerial() {
  if (!("serial" in navigator)) {
    appendLine("Web Serial API not supported in this browser; use Chrome/Edge or Demo Stream.", "SYS");
    return;
  }

  try {
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: Number(baudSelect.value) });
    statusText.textContent = `Connected (${baudSelect.value} baud)`;
    writer = port.writable.getWriter();

    const decoder = new TextDecoderStream();
    port.readable.pipeTo(decoder.writable);
    const reader = decoder.readable.getReader();

    appendLine("Serial port opened.", "SYS");
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (value) appendLine(value.trimEnd(), "RX");
    }
  } catch (err) {
    appendLine(`Serial error: ${err.message}`, "ERR");
  }
}

function toggleDemoStream() {
  if (simTimer) {
    clearInterval(simTimer);
    simTimer = null;
    simBtn.textContent = "Run Demo Stream";
    statusText.textContent = port ? statusText.textContent : "Disconnected";
    return;
  }

  statusText.textContent = "Demo Stream Active";
  simBtn.textContent = "Stop Demo";
  simTimer = setInterval(() => {
    const v = (12.1 + Math.random() * 0.8).toFixed(2);
    const rssi = Math.round(-48 - Math.random() * 18);
    appendLine(`ESP-NOW OK | VBAT=${v}V | RSSI=${rssi} dBm`, "SIM");
  }, 1200);
}

connectBtn.addEventListener("click", connectSerial);
simBtn.addEventListener("click", toggleDemoStream);

cmdForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const cmd = cmdInput.value.trim();
  if (!cmd) return;
  cmdInput.value = "";
  appendLine(cmd, "TX");

  if (writer) {
    await writer.write(new TextEncoder().encode(`${cmd}\n`));
  } else if (cmd.toUpperCase() === "HELP") {
    appendLine("Commands: STATUS, PING, REBOOT (demo echo active)", "SIM");
  }
});

clearBtn.addEventListener("click", () => {
  logLines.length = 0;
  terminal.textContent = "";
  lineCount.textContent = "0";
});

exportBtn.addEventListener("click", () => {
  const blob = new Blob([logLines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "esp32-serial-log.txt";
  a.click();
  URL.revokeObjectURL(url);
});

appendLine("Ready. Click 'Connect USB' (Chrome/Edge) or 'Run Demo Stream' to inspect telemetry.", "SYS");
