import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bienvenue sur l'API du relevé bancaire");
    return;
  }

  res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("page introuvable");
});

server.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
