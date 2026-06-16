const express = require('express');
const router  = express.Router();

const users = { admin: 'admin123', sakshi: 'campus2024', krish: 'pass123' };

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: 'Username and password required' });
  if (users[username] === password)
    return res.json({ success: true, user: username, message: 'Login successful' });
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});

module.exports = router;
