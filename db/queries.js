const pool = require("./pool")

async function getUsers(){
    const {rows} = await pool.query("SELECT * FROM users")
    return rows;
}

async function insertUsers(firstname, lastname, username, password){
    await pool.query("INSERT INTO users (firstname, lastname, username, password) VALUES ($1, $2, $3, $4)", [
        firstname, lastname, username, password
    ])
}

module.exports = {
    getUsers,
    insertUsers
}