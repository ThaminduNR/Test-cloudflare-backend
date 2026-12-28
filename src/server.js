// Starts the API with Node (your computer, Docker, Render).
import { app } from "./app.js";

const port = Number(process.env.PORT || 3000);

const server = app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API ready on http://localhost:${port}`);
});

function stop() {
  server.close(() => process.exit(0));
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
