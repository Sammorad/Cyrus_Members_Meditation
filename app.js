const express = require("express")
const path = require("node:path")

const session = require ("express-session")
const passport = require ("passport");
const LocalStrategy = require("passport-local").Strategy
const routes = require("./routes/router")

const app = express();
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(express.static('public'))
app.use(session({
    secret: "cats",
    resave:false,
    saveUninitialized:false
}))
app.use(passport.session())
app.use(express.urlencoded({ extended:false }))

const PORT = process.env.PORT || 3000

app.use("/", routes )

app.listen(3000, (error)=>{
    if(error){
        throw error
    }else{
        console.log(`I am good at port ${PORT}`)
    }
})