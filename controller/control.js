const pool = require("../db/pool")
const query = require("../db/queries")
const bcrypt = require("bcryptjs")

const bibleBooks = [
    // Old Testament
    "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy",
  "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel",
  "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra",
  "Nehemiah", "Esther", "Job", "Psalms", "Proverbs",
  "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations",
  "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk",
  "Zephaniah", "Haggai", "Zechariah", "Malachi",

  // New Testament
  "Matthew", "Mark", "Luke", "John", "Acts",
  "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians",
  "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians", "1 Timothy",
  "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
  "1 Peter", "2 Peter", "1 John", "2 John", "3 John",
  "Jude", "Revelation"]

async function getSignup(req, res) {
    res.render("sign-up-form")
    
}
async function postSignup(req, res) {
    try{
        const {firstname, lastname, username, password} = req.body
        const hashedPassword = await bcrypt.hash(password,12)
        await query.insertUsers(firstname, lastname, username, hashedPassword)
        res.redirect("/")
        
    }catch(err){
        throw err
    }
    
}
async function getIndex(req, res){
    const messages = await query.getMessages()
    res.render("index", {title: "Cyrus Company", messages})
}

function getCreateMessages(req, res){
    res.render("newMessage", {bibleBooks:bibleBooks, title:"Cyrus Company"})

}

function login(req, res){
    res.render("login", {title: "Cyrus Company Login"})
}

function logout(req, res, next){
    req.logout((err) =>{
        if (err){
            return next(err)
        }
        res.redirect("/")
    })
  
}

async function  postMessage(req, res){
        if (!req.user){
            return res.redirect("/log-in")
        }else {
            const {bibleText, bibleChapter, bibleVerse, inspiration, date} = req.body
        const bible = bibleText + " " + bibleChapter + ": "+ bibleVerse
        const users_id = req.user.id
        await query.insertInsp(bible, inspiration,date, users_id)
        res.redirect("/")


        }
        
    }


async function delMessage(req, res) {
    const { id } = req.params
    await query.delMessage(id)
    res.redirect("/")
    
}

module.exports = {
    getSignup,
    getIndex,
    postSignup,
    getCreateMessages,
    login,
    logout,
    postMessage,
    delMessage
    
}