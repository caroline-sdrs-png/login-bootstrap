import express from "express"
const app = express();

import usersRoutes from "../routes/usersRoutes.js";
app.use(usersRoutes);

//Middleware to formatar o body para JSON
app.use(express.json());
// Para formatar os dados do formuiário (x-ww-urlencoded)
app.use(express.urlencoded({extended:true}));

export default app;
