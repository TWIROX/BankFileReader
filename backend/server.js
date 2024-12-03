const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const app = express()
<<<<<<< Updated upstream
=======
const multer = require('multer')
const csv = require('csv-parser')
const fs = require('fs').promises;
>>>>>>> Stashed changes

app.use(cors(
))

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

<<<<<<< Updated upstream
=======
app.post("/api/upload", upload.single("file"), async (req, res) => {
    try {
        const fileContent = await fs.readFile(req.file.path);
        const fileString = fileContent.toString('utf8'); 
        const rows = fileString.split('\n').map(row => row.split(';'));
        const headers= rows[0].map(h => h.trim().toLowerCase());
        
        // Define which columns you want to import
        const allowedColumns = {
            'volgnummer': 'volgnummer',
            'uitvoeringsdatum': 'uitvoeringsdatum',
            'bedrag' : 'bedrag',
            'rekeningnummer' : 'rekeningnummer',
            'tegenpartij' : 'tegenpartij',
            'naam van de tegenparij' : 'naam',
            'mededeling' : 'mededeling',
            'details' : 'details'
        }

        // Create a mapping of column indexes we want to keep
        const columnIndexes = {};
        headers.forEach((header, index) => {
        // Check if this header is in our allowed columns
        if (allowedColumns[header]) {
            columnIndexes[allowedColumns[header]] = index;
            }
        });
        

        const convertToMySQLFormat = (value, type) => {
            if (value === '' || value === undefined) return null;

            switch(type) {
                case 'decimal':
                    const num = parseFloat(value.replace(',', '.'));
                    return isNaN(num) ? null : num;
                
                case 'date':
                    const [day, month, year] = value.split('/');
                    return `${year}-${month}-${day}`;
                
                case 'string':
                    return value.trim();
                    
                
                    default:
                    return value;
                }
            };

            const values = rows.slice(1).map(row => {
                
            // Process data rows with only allowed columns    
                const processed = {
                    volgnummer: convertToMySQLFormat(row[columnIndexes.volgnummer], 'string'),
                    uitvoeringsdatum: convertToMySQLFormat(row[columnIndexes.uitvoeringsdatum], 'date'),
                    bedrag: convertToMySQLFormat(row[columnIndexes.bedrag], 'decimal'),
                    rekeningnummer: convertToMySQLFormat(row[columnIndexes.rekeningnummer], 'string'),
                    tegenpartij: convertToMySQLFormat(row[columnIndexes.tegenpartij], 'string'),
                    naam: convertToMySQLFormat(row[columnIndexes.naam], 'string'),
                    mededeling: convertToMySQLFormat(row[columnIndexes.mededeling], 'string'),
                    details: convertToMySQLFormat(row[columnIndexes.details], 'string'),
                };


                console.log('Processed row:', processed); // Debug log
                return processed;
            })

            // Insert into MySQL
            const query = `
            INSERT INTO firsttable 
            (volgnummer, uitvoeringsdatum, bedrag, rekeningnummer, tegenpartij, naam, mededeling, details)
            VALUES ?
            `;

            const formattedValues = values.map(v => [
            v.volgnummer,
            v.uitvoeringsdatum,
            v.bedrag,
            v.rekeningnummer,
            v.tegenpartij,
            v.naam,
            v.mededeling,
            v.details
            ]);

            connection.query(query, [formattedValues], (error, results) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({
                        error: 'Duplicate email found',
                        details: error.message
                    });
                }
                return res.status(500).json({
                    error: 'Database insertion failed',
                    details: error.message
                });
            }

            res.json({
                message: 'Data inserted successfully',
                rowsInserted: results.affectedRows
            });
        });

        } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'File processing failed' });
        } finally {
        // Clean up uploaded file
        try {
            await fs.unlink(req.file.path);
        } catch (error) {
            console.error('Error deleting file:', error);
        }
    }
})

>>>>>>> Stashed changes
app.listen(3000, () => {
    console.log('Server running on port 3000')})