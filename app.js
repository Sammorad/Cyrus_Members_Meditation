const express = require("express")
require("dotenv").config()
const path = require("node:path")
const pool = require("./db/pool")
const session = require ("express-session")
const passport = require ("passport");
const LocalStrategy = require("passport-local").Strategy
const routes = require("./routes/router");

const bcrypt = require("bcryptjs")

const app = express();

// Auto-create tables on startup
(async () => {
  try {
    const SQL = `
CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
firstname VARCHAR (255),
lastname VARCHAR (255),
username VARCHAR (255),
password VARCHAR (255)
);

CREATE TABLE IF NOT EXISTS messages (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
bibleText VARCHAR (255),
personalInsight VARCHAR (255),
date DATE,
users_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
 );
 `;
    await pool.query(SQL);
    console.log("Database tables created/verified ✓");
  } catch (err) {
    console.error("Database setup error:", err);
  }
})();
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")

app.use(express.static('public'))
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false
}))
app.use(passport.initialize())
app.use(passport.session())
app.use(express.urlencoded({ extended:false }))

const PORT = process.env.PORT || 3000


passport.use(
    new LocalStrategy(async (username, password, done) =>{
        try{
            const {rows} = await pool.query("SELECT * FROM users WHERE username = $1", [username])
            const user = rows[0]

            if (!user){
                return done (null, false, {message: "Incorrect Username"})
            }
            if (!(await bcrypt.compare(password, user.password))){
                return done(null, false, {message: "Incorrect Password"})

            }
            return done(null, user)
        }catch (err){
            return done(err)
        }
    })
)
passport.serializeUser((user, done) =>{
    done(null, user.id)
})

passport.deserializeUser(async(id, done) => {
    try{
        const {rows} = await pool.query("SELECT *FROM users WHERE id = $1 ", [id])
        const user = rows[0]

        done(null, user)

    }catch(error){
        done(error)
    }

})

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});
app.use("/", routes )


app.post("/log-in", passport.authenticate("local", {
    successRedirect:"/",
    failureRedirect: "/",
    failureMessage: true,
}))

// Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).send("Internal Server Error: " + err.message);
});

app.listen(PORT, (error)=>{
    if(error){
        throw error
    }else{
        console.log(`I am good at port ${PORT}`)
    }
})