const db = require('../database/db')

exports.register = async (user) => {
    try {

        // destructure the user object
        const {name, email, password} = user

        //perform sql operation or query to save the user in db
        const [rows] = await db.execute(`INSERT INTO users (name, email, password) VALUES (?, ?, ?)`, [name, email, password])
        return rows
    } catch (error) {
        console.log(error)
    }
}

exports.findByEmail = async (email) => {
    try {
        const [rows] = await db.execute(`SELECT id, email, password from users WHERE email=?`,[email])
        return rows[0]
    } catch (error) {
        console.log(error)
    }
}


exports.getUserProfileByIdAndEmail = async (id, email) => {
    try {
        const [rows] = await db.execute(`SELECT id, name, email, created_at from users WHERE id=? AND email=?`,[id, email])
        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

exports.saveRefreshToken = async (id, refreshToken) => {
    try {
        const [rows] = await db.execute(`UPDATE users SET refresh_token=? WHERE id=?`, [refreshToken, id])
        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

exports.findByRefreshToken = async (refreshToken) => {
    try {
        console.log(refreshToken)
        const [rows] = await db.execute(`SELECT id, name, email, refresh_token FROM users WHERE refresh_token=?`, [refreshToken])
        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

exports.deleteRefreshToken = async (id) => {
    try {
        const [rows] = await db.execute(`UPDATE users SET refresh_token=? WHERE id=?`, [null, id])
        return rows
    } catch (error) {
        console.log(error)
    }
}

