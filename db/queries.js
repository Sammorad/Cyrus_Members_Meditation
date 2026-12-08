const pool = require("./pool")

async function getUsers(){
    const {rows} = await pool.query("SELECT * FROM users")
    return rows;
}

async function getMessages(){
    const {rows} = await pool.query("SELECT messages.*, users.firstname, users.lastname FROM messages JOIN users ON users.id = messages.users_id")
    return rows;
}

async function insertUsers(firstname, lastname, username, password){
    await pool.query("INSERT INTO users (firstname, lastname, username, password) VALUES ($1, $2, $3, $4)", [
        firstname, lastname, username, password
    ])
}

async function insertInsp(bible, inspiration, date, users_id) {
    await pool.query("INSERT INTO messages (bibletext,personalinsight,date, users_id ) VALUES ($1, $2, $3, $4)", [
        bible, inspiration, date, users_id
    ] )
    
}

async function delMessage(id) {
    await pool.query("DELETE FROM messages WHERE $1 = messages.id", [id])

    
}

module.exports = {
    getUsers,
    insertUsers,
    insertInsp,
    getMessages,
    delMessage
}