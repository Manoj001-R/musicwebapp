const express = require('express');
const path = require('path');
const app = express();

// Serve static files (HTML, CSS, JS, audio)
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Music player running at http://localhost:${PORT}`);
});
