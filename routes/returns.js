const express = require("express");
const router = express.Router();

let returns = []; // Mock iade talepleri

// İade talebi oluştur
router.post("/", (req, res) => {
  const { orderId, reason } = req.body;

  const newReturn = {
    id: "RET-" + (returns.length + 1),
    orderId,
    reason,
    status: "pending"
  };

  returns.push(newReturn);
  res.json(newReturn);
});

// Tüm iadeleri listele
router.get("/", (req, res) => {
  res.json(returns);
});

// İade durumunu güncelle (onayla/reddet)
router.put("/:id", (req, res) => {
  const { status } = req.body;
  const returnId = req.params.id;

  const found = returns.find(r => r.id === returnId);
  if (!found) return res.status(404).json({ error: "Return not found" });

  found.status = status;
  res.json(found);
});

module.exports = router;
