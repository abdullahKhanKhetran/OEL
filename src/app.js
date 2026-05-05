const express = require('express');
const { buildContainer } = require('./container');
const buildRoutes = require('./interfaces/http/routes');
const errorHandler = require('./interfaces/http/middleware/errorHandler');

function createApp() {
  const app = express();
  const container = buildContainer();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/', (req, res) => res.send('OEL server is running'));
  app.use('/api', buildRoutes(container));

  app.use(errorHandler);
  return app;
}

module.exports = createApp;
