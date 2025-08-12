const express = require("express");
const path = require("path");

const app = express();

const port = process.env.PORT || 8000;

const pdfPath = path.join(__dirname, "case_study.pdf");

app.get("/", (req, res) => {
  res.sendFile(pdfPath, (err) => {
    if (err) {
      console.log("error sending file:", err);
      res.status(500).send("Error serving the PDF file.");
    }
  });
});

app.listen(port, () => {
    console.log(`Server is up an drunning on port ${port}`)
})