const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const app = express()
const multer = require('multer')

app.use(cors(
))

const upload = multer({dest: './uploads/'}) //define temporary folder in current folder to store uploaded files

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Mot0300275!!',
    database: 'test',   
})

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err)
        return
    }
    console.log('Connected to database successfully')
})

app.get('/api/data', (req, res) => {
    console.log('API endpoint hit')
    connection.query('SELECT * FROM firsttable', (err, results) => {
        if (err) {
            console.error(err)
            res.status(500).send('Error getting data')
            return
        }
        console.log('Query results:', results)
        res.json(results)
    })
})

app.post("/api/upload", upload.single("file"), (req, res) => {
    res.json({file: req.file})
} )

app.listen(3000, () => {
    console.log('Server running on port 3000')})