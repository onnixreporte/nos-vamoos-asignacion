const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const SELF_PING_ENABLED = process.env.SELF_PING_ENABLED === "true";
const SELF_PING_URL = process.env.SELF_PING_URL;
const SELF_PING_INTERVAL_MS = Number(process.env.SELF_PING_INTERVAL_MS || 14 * 60 * 1000);

// Estado en memoria (se pierde al reiniciar el servidor).
const state = {
  value: ""
};

app.use(express.json());
app.use(express.static("public"));

app.get("/healthz", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/api/state", (_req, res) => {
  res.json(state);
});

app.put("/api/state", (req, res) => {
  const { value } = req.body;

  if (value === undefined) {
    return res.status(400).json({
      error: "Debes enviar el campo 'value' en el body JSON."
    });
  }

  state.value = value;
  return res.json({ message: "Estado actualizado", state });
});

function startSelfPing() {
  if (!SELF_PING_ENABLED) {
    return;
  }

  if (!SELF_PING_URL) {
    console.warn("[self-ping] SELF_PING_ENABLED=true pero falta SELF_PING_URL.");
    return;
  }

  if (!Number.isFinite(SELF_PING_INTERVAL_MS) || SELF_PING_INTERVAL_MS < 60000) {
    console.warn("[self-ping] SELF_PING_INTERVAL_MS invalido. Usa un valor >= 60000.");
    return;
  }

  setInterval(async () => {
    try {
      const response = await fetch(SELF_PING_URL, { method: "GET" });
      console.log(`[self-ping] ${response.status} ${SELF_PING_URL}`);
    } catch (error) {
      console.error(`[self-ping] Error al llamar ${SELF_PING_URL}:`, error.message);
    }
  }, SELF_PING_INTERVAL_MS);

  console.log(`[self-ping] Activo cada ${SELF_PING_INTERVAL_MS}ms hacia ${SELF_PING_URL}`);
}

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
  startSelfPing();
});
