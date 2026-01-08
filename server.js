const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🎤 Multilingual Text-to-Speech Server running on http://localhost:${PORT}`);
  console.log('📱 Features: 14+ Languages • Multiple Accents • Voice Selection');
});