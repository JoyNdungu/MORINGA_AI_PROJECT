const express = require('express');
const cors = require('cors');
const helloRoutes = require('./routes/hello');

const app = express();
app.use(cors()); // allow requests from frontend
app.use(express.json());

// API route
app.use('/api/hello', helloRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));