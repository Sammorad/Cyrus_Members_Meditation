require("dotenv").config()
const { Client } = require("pg")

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

 async function main() {
    console.log("seeding .....")
    const client = new Client({
        connectionString: "postgresql://dejiowoeye:Odunayo$2025@localhost:5432/top_users"
    })  
    await client.connect();
    await client.query(SQL);
    await client.end()
    console.log("done")
    
 }

 main()