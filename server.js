const express = require('express');
const logger = require('./logging');
const app = express();

app.get('/', (req, res) => {
  logger.emit({ severityText: 'INFO', body: 'Root endpoint hit' });
  res.send('Hello from Sample Node Logs app!');
});

app.get('/error', (req, res) => {
  logger.emit({ severityText: 'ERROR', body: 'Intentional error occurred' });
  res.status(500).send('Something went wrong!');
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  logger.emit({ severityText: 'INFO', body: `Listening on port ${port}` });
  console.log(`Listening on port ${port}`);
});
