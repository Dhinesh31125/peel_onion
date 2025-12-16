const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// Import routes
const torRoutes = require("./routes/torRoutes");
app.use("/api/tor", torRoutes);

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
