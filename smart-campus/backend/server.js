const express    = require('express');
const cors       = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
const authRoutes  = require('./routes/auth');
const navRoutes   = require('./routes/navigation');
const bookRoutes  = require('./routes/booking');
const eventRoutes = require('./routes/events');

app.use('/api/auth',       authRoutes);
app.use('/api/navigation', navRoutes);
app.use('/api/booking',    bookRoutes);
app.use('/api/events',     eventRoutes);

app.get('/api/ping', (req, res) => res.json({ ok: true, message: 'Server is running' }));

app.listen(3000, () => {
  console.log('Smart Campus server running on http://localhost:3000');
});
