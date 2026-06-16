const express = require('express');
const router  = express.Router();

const bookingQueue = [];

router.post('/', (req, res) => {
  const { resource, time, user } = req.body;
  if (!resource || !time || !user)
    return res.status(400).json({ error: 'resource, time and user are required' });
  const booking = { id: Date.now(), resource, time, user, status: 'queued' };
  bookingQueue.push(booking);
  res.json({ success: true, booking, queueLength: bookingQueue.length });
});

router.get('/', (req, res) => {
  res.json(bookingQueue);
});

module.exports = router;
