import express, {json, urlencoded} from 'express';
const app = express();

import {loggerMiddleware} from '../middleware/index.js';

//importando as rotas
import routes from '../routes/index.js';

app.use('/api', routes);

//middleware to formatar o body json
app.use(json());
//para formatar od dados do formulário (x-www-form-urlencoded)
app.use(urlencoded({extended: true }));

app.use(loggerMiddleware);

export default app;