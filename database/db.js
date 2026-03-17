const mysql = require('mysql2/promise.js')

const db = mysql.createPool({
    host: process.env.DB_HOST,
    database : process.env.DB_NAME,
    user : process.env.DB_USER,
    password: process.env.DB_PASSWORD
})

;(async ()=> {
    try {
        const connection = await db.getConnection()
        console.log(`Mysql Connected Successfully`)
        connection.release()
    } catch (error) {
        console.log(error)
    }
})()

module.exports = db;