const mysql = require('mysql2');

const connection = mysql.createConnection({
    host:'localhost',
    user:'nowshadnoshib',
    password:'nowshad1802',
    database:'crud_db_portfolio'
})

connection.connect(err=>{
    if(err) throw err;
     console.log('Database Connected');    
})

module.exports = connection;