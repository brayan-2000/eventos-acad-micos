const path = require("node:path");
const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const distDirectory = path.join(__dirname, "dist");
const indexFile = path.join(distDirectory, "index.html");
const middlewares = jsonServer.defaults({ static: distDirectory });
const port = Number(process.env.PORT) || 3001;

server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use("/api", router);
server.get("*", (request, response, next) => {
  response.sendFile(indexFile, (error) => {
    if (error) next(error);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`CampusEventos is listening on port ${port}`);
});
