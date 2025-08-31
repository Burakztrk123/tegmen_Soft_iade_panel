const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.json());

// 1) Statik dosyalar (public/)
const STATIC_DIR = path.join(__dirname, "public");
app.use(express.static(STATIC_DIR));

// 2) Router (iade işlemleri)
const returnsRouter = require("./routes/returns");
app.use("/api/returns", returnsRouter);

// 3) Mock sipariş listesi
const orders = require(path.join(__dirname, "data", "orders.json"));
app.get("/api/orders", (req, res) => res.json(orders));

// 4) Kök bilgi ve debug yardımcıları
app.get("/", (req, res) => {
  res.send("MVP Returns API ✅  /index.html (müşteri)  /admin.html (satıcı)");
});

// (Geçici) Her koşulda açılsın diye dosya servis eden net rotalar:
app.get("/index.html", (req, res) => {
  res.sendFile(path.join(STATIC_DIR, "index.html"));
});
app.get("/admin.html", (req, res) => {
  res.sendFile(path.join(STATIC_DIR, "admin.html"));
});

// 5) Sunucu
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Mock API running on http://localhost:${PORT}`);
  console.log("DIRNAME:", __dirname);
  console.log("STATIC PATH:", STATIC_DIR);
});
