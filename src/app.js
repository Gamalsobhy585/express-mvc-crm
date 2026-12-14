const path = require('path');
const express = require('express');
const helmet = require('helmet');
const { isProduction } = require('./config/app');
const sessionMiddleware = require('./config/session');
const viewData = require('./middlewares/viewData');
const theme = require('./middlewares/theme');
const csrf = require('./middlewares/csrf');
const customerImageUpload = require('./middlewares/customerImageUpload');
const { requireAuth } = require('./middlewares/auth');
const routes = require('./routes');
const { notFound, serverError } = require('./middlewares/errors');

const app = express();

if (isProduction) app.set('trust proxy', 1);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(
  helmet({
    // Upgrading to HTTPS would break plain http in local development
    contentSecurityPolicy: {
      directives: { upgradeInsecureRequests: isProduction ? [] : null },
    },
  }),
);
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(sessionMiddleware);
app.use(viewData);
app.use(theme);
// Multipart bodies must be read before the CSRF check, which needs the _csrf field
app.post(['/customers', '/customers/:id'], requireAuth, customerImageUpload);
app.use(csrf);
app.use(routes);
app.use(notFound);
app.use(serverError);

module.exports = app;
