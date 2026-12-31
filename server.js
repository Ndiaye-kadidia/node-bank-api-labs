// server.js

import { createServer } from "node:http";
import { getBalance } from "./functions/balance.js";
import { transactions } from "./data/transactions.js";
import { sendJson } from "./lib/send-json.js";
const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  // API en lecture seule
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    sendJson(res, 405, {
      error: "Méthode non autorisée",
    });

    return;
  }
  if (req.url === "/") {
    sendJson(res, 200, {
      message: "Bienvenue sur l'API du relevé bancaire",
    });

    return;
  }

  if (req.url === "/health") {
    sendJson(res, 200, {
      status: "ok",
    });

    return;
  }

  if (req.url === "/transactions") {
    sendJson(res, 200, transactions);
    return;
  }

  if (req.url === "/balance") {
    sendJson(res, 200, {
      balance: getBalance(transactions),
    });

    return;
  }

  sendJson(res, 404, {
    error: "Route introuvable",
  });
});
server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
