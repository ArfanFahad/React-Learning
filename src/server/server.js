import express from "express";
import multer from "multer";
import cors from "cors";
import { config } from "../utils/fileConfig.js";
const app = express();
const PORT = 5000;

// cors
app.use(cors());

// making uploads folder public
app.use("/uploads", express.static(config.uploadFolderRoute));

// storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, config.uploadFolderRoute);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const uploads = multer({ storage: storage });

// Route
app.post("/uploads", uploads.single("myfile"), (req, res) => {
  console.log("File Info: ", req.file);
  console.log("Form Data: ", req.body);

  res.json({
    message: "File upload successfully",
    filename: req.file.filename,
    fileUrl: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Server is running on: http://localhost:${PORT}`);
});
