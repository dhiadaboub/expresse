// require express
const express = require("express")

// create instance of express
const app = express() 

// static files
app.use(express.static("public"))

// create PORT
const PORT = 3000 || 3001

// create server
app.listen(PORT, (error) => {
    error
      ? console.log(`Error while starting server: ${error}`)
      : console.log(`Server is running on http://localhost:${PORT}`);
})

// create route
app.get("/", (req, res) => {
    res.send("API is working")
})

// require checkDate middleware
const checkDate = require("./middlewares/checkDate")
app.use(checkDate)

// pug template engine
app.set("view engine", "pug")
app.set("views", "./views")

// create route home
app.get("/home", (req, res) => {
    res.render("home.pug")
}) 

// create route services
app.get("/services", (req, res) => {
  res.render("services.pug");
}); 

// create route contact
app.get("/contact", (req, res) => {
  res.render("contact.pug");
}); 