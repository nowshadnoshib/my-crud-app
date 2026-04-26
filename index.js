const express = require('express');
const { engine } = require('express-handlebars');
const db = require('./db');

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
 
app.get('/', (req, res) => {
    db.query('SELECT * FROM students_port', (err, rows) => {
        if (err) throw err;
        res.render('home', { students: rows })
    })
})

app.get('/add', (req, res) => {
    res.render('add')
})

app.post('/add', (req, res) => {
    const { name, roll, address, mobile } = req.body;
    db.query('INSERT INTO students_port (Name,Roll,Address,Mobile) VALUES (?,?,?,?)', [name, roll, address, mobile]);
    res.redirect('/');
})

app.get('/edit/:id', (req, res) => {

    db.query('SELECT * FROM students_port WHERE id=?', [req.params.id], (err, rows) => {
        if (err) throw err;
        res.render('edit', { student: rows[0] });
    })
})


app.post('/edit/:id', (req, res) => {
    const { name, roll, address, mobile } = req.body;
    db.query('UPDATE students_port SET Name=?, Roll=?, Address=?,Mobile=? WHERE id=?', [name, roll, address, mobile,req.params.id]);
    res.redirect('/');
})

app.get('/delete/:id', (req, res) => {

    db.query('DELETE FROM students_port WHERE id=?', [req.params.id]);
    res.redirect('/');
})

app.listen(8080, () => {
    console.log('Server Running On http://localhost:8080');
})
