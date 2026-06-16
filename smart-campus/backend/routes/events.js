const express = require('express');
const router  = express.Router();
const data    = require('../data/campus.json');

router.get('/', (req, res) => {
  res.json(data.events || []);
});

router.post('/', (req, res) => {
  const { title, date, venue, time } = req.body;
  if (!title || !date || !venue)
    return res.status(400).json({ error: 'title, date and venue are required' });
  const event = { id: Date.now(), title, date, venue, time };
  if (!data.events) data.events = [];
  data.events.push(event);
  res.json({ success: true, event });
});

module.exports = router;
