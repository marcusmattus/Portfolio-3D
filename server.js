const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('frontend'));

app.listen(PORT, () => {
  console.log(`Portfolio 3D server running on port ${PORT}`);
});