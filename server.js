const express = require("express");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});

require("./app/routes/tutorial.routes")(app);

const db = require("./app/models");

// Función para esperar X milisegundos
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startServer() {
  console.log("⏳ Esperando 60 segundos para que MySQL esté listo...");
  await delay(60000);

  try {
    await db.sequelize.sync();
    console.log("✅ Synced db.");
  } catch (err) {
    console.log("❌ Failed to sync db: " + err.message);
  }

  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}.`);
  });
}

// Iniciar todo
startServer();
