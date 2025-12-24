const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
  res.send('hello from server 2');
});

app.listen(PORT, () => {
  console.log(`Server 2 is running on port ${PORT}`);
});
