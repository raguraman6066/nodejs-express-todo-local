const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.production"
    : ".env.development";
require("dotenv").config({ override: true, path: envFile });

const express = require("express");
const app = express(); //created express server
var morgan = require("morgan");
var helmet = require("helmet");
const todoRoutes = require("./routes/todo");
console.log(process.env.KEY);

app.set("view engine", "pug");
app.use(helmet()); //secure header
//middleware 1
app.use(express.json()); //inbuilt middleware , parse json data
//middleware 2
app.use(express.urlencoded({ extended: true }));

app.use("/avatar", express.static("public"));
app.use("/api/todos", todoRoutes);
if (app.get("env") === "development") {
  app.use(morgan("dev")); //log
  console.log("morgan added");
}
// console.log(`process env ${process.env.NODE_ENV}`);
// console.log(app.get("env")); //development

//middleware 3
app.use((req, res, next) => {
  // console.log(`${req.method} ${req.url}`);
  next(); //call next middleware,without this it stuck here.
});

app.get("/", (req, res) => {
  res.send("TaskTrek Project");
});

app.get("/html", (req, res) => {
  res.render("template", {
    title: "blog1",
    heading: "template engine",
    content: "pug template engine",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server started listing on ${PORT}`);
});
