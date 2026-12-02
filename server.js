const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas (paste YOUR connection string)
mongoose.connect("mongodb+srv://athartechnicaltrainer_db_user:12345@cluster0.trjtvzf.mongodb.net/studentdb?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err.message));

// 2. Model = shape of a document
const Student = mongoose.model("Student", { name: String, course: String });

// 3. CRUD routes
app.get("/students", async (req, res) => res.json(await Student.find()));               // READ
app.post("/students", async (req, res) => res.json(await Student.create(req.body)));    // CREATE
app.put("/students/:id", async (req, res) =>                                            // UPDATE
  res.json(await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/students/:id", async (req, res) =>                                         // DELETE
  res.json(await Student.findByIdAndDelete(req.params.id)));

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
