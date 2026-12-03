import 'dotenv/config';
import app from './src/config/server.js';

app.listen(process.env.NODE_PORT, () => {
    console.log('Servidor rodando na porta ' + process.env.NODE_PORT);
});