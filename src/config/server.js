import express, {json, urlencoded} from 'express';
const app = express();

//middleware to formatar o body json
app.use(json());
//para formatar od dados do formulário (x-www-form-urlencoded)
app.use(urlencoded({extended: true}));