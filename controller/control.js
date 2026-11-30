const pool = require("../db/pool")
const query = require("../db/queries")

async function getSignup(req, res) {
    res.render("sign-up-form")
    
}
async function postSignup(req, res) {
    try{
        const {firstname, lastname, username, password} = req.body
        await query.insertUsers(firstname, lastname, username, password)
        res.redirect("/")
        
    }catch(err){
        throw err
    }
    
}
async function getIndex(req, res){
    res.render("index", {title: "Cyrus Company"})
}




module.exports = {
    getSignup,
    getIndex,
    postSignup
}