// // const express = require("express");
// // const cors = require("cors");
// // const { Pool } = require("pg");
// // require("dotenv").config();

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // const pool = new Pool({
// //   connectionString: process.env.DATABASE_URL,
// //   ssl: { rejectUnauthorized: false }
// // });

// // app.post("/execute", async (req, res) => {
// //   const { query } = req.body;

// //   if (!query.toLowerCase().startsWith("select")) {
// //     return res.status(400).json({ error: "Only SELECT queries allowed" });
// //   }

// //   try {
// //     const result = await pool.query(query);
// //     res.json(result.rows);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // } catch (err) {
// //   console.error("DB ERROR:", err);
// //   res.status(500).json({ error: err.message || "Unknown error" });
// // }
// // });

// // app.listen(5000, () => console.log("Server running on port 5000"));






// require("dns").setDefaultResultOrder("ipv4first");

// const express = require("express");
// const cors = require("cors");
// const { Pool } = require("pg");
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const mongoose = require("mongoose");

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.error("MongoDB Error:", err));

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: { rejectUnauthorized: false }
// });

// // ✅ test connection on startup
// pool.connect()
//   .then(() => console.log("DB CONNECTED ✅"))
//   .catch(err => console.error("DB ERROR:", err));

// app.post("/execute", async (req, res) => {
//   const { query } = req.body;

//   if (!query || !query.toLowerCase().startsWith("select")) {
//     return res.status(400).json({ error: "Only SELECT queries allowed" });
//   }

//   try {
//     const result = await pool.query(query);
//     res.json(result.rows);
//   } catch (err) {
//     console.error("QUERY ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));






require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectMongo = require("./config/mongo");

const assignmentRoutes = require("./routes/assignmentRoutes");
const queryRoutes = require("./routes/queryRoutes");
const hintRoutes = require("./routes/hintRoutes");

const app = express();

connectMongo();

app.use(cors());
app.use(express.json());

app.use("/assignments", assignmentRoutes);
app.use("/execute", queryRoutes);
app.use("/hint", hintRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});