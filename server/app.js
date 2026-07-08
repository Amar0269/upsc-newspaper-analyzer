require("dotenv").config();

const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/analyze");

const app = express();

app.use(cors());

app.use(express.json({
    limit: "10mb"
}));

app.use("/api/analyze", analyzeRoute);

const PORT = process.env.PORT || 7001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});