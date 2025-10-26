// Buglyos Attila, 2025-10-26, II/E

const express = require('express');
const app = express();
const port = 8000;


const researchRoutes = require('./routes/research');
const researchersRoutes = require('./routes/researchers');


app.use(express.json());


app.use('/api/researches', researchRoutes);
app.use('/api/researchers', researchersRoutes);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
