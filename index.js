import express from "express";
import cors from "cors";
import { readdirSync } from "fs";
import mongoose from "mongoose";
import csrf from "csurf";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import * as dotenv from "dotenv";
import { createRequire } from "module";
import {fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';
import allRoutesRouter from './routes/allRoutes.js';
const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));


dotenv.config();
//const morgan = require("morgan");
//require("dotenv").config();

const csrfProtection = csrf({ cookie: true });

// create express app
const app = express();

// db
mongoose
  .connect(process.env.DATABASE, {
    useNewUrlParser: true,
    //useFindAndModify: false,
    useUnifiedTopology: true,
    //useCreateIndex: true,
  })
  .then(() => console.log("**DB CONNECTED Successfully**"))
  .catch((err) => console.log("DB CONNECTION ERROR  => ", err));



// apply middlewares
app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

// route  (Using dyanmic routing)

//readdirSync("./routes").map((r) => app.use("/api", require(`./routes/${r}`)));

//readdirSync("./routes").map((r) => {
  //const route = require(`./routes/${r}`);
  //app.use("/api", route);
//});

//readdirSync('./routes')
//  .filter((file) => file.endsWith('.js'))
//  .forEach(async (file) => {
//    const route = await import(path.join(__dirname, 'routes', file));
//    app.use('/api', route);
//  });

// route (Using Static routing)

 app.use('/api',allRoutesRouter);


// csrf
app.use(csrfProtection);

app.get("/api/csrf-token", (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// port
const port = process.env.PORT || 8000;

app.listen(port, () => console.log(`Server is running on port ${port}`));

export default app;