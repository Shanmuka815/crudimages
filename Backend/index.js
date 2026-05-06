const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
const { MongoClient, ServerApiVersion } = require("mongodb");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const cors = require("cors");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
mongoose.set("strictQuery", false);

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  image: String
});
const Student = mongoose.model("Student", studentSchema);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });
const handleUpload = (req, res, next) => {
  const contentType = req.headers["content-type"] || "";
  if (contentType.startsWith("multipart/form-data")) {
    return upload.single("image")(req, res, next);
  }
  return next();
};

app.post("/create", handleUpload, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const student = new Student({
      name,
      email,
      phone,
      image: req.file ? req.file.filename : ""
    });
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/update/:id", handleUpload, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const updateData = { name, email, phone };

    if (req.file) {
      const student = await Student.findById(req.params.id);
      if (student.image) {
        const oldPath = path.join(__dirname, "uploads", student.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      updateData.image = req.file.filename;
    }

    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.delete("/delete/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student.image) {
      const oldPath = path.join(__dirname, "uploads", student.image);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const mongoURI = process.env.MONGO_URI ||
  "mongodb+srv://shannu:1995@cluster0.dsfdmt2.mongodb.net/Crudimage?retryWrites=true&w=majority";

const client = new MongoClient(mongoURI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function startServer() {
  try {
    console.log("Attempting to connect to MongoDB Atlas...");
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    await mongoose.connect(mongoURI);
    console.log("Mongoose connected");

    app.listen(3010, () => console.log("Server running on port 3010"));
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    console.error("Please check:");
    console.error("1. Your Atlas cluster URL and credentials");
    console.error("2. Network connectivity");
    console.error("3. IP whitelist in Atlas (0.0.0.0/0 for testing)");
    process.exit(1);
  } finally {
    await client.close();
  }
}

startServer();
