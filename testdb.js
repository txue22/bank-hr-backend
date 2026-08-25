const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'PST_777432',
  port: 3306,
})

connection.connect((err) => {
  if (err) {
    console.log('ເຊື່ອມຕໍ່ບໍ່ໄດ້:', err.message)
    return
  }
  console.log('ເຊື່ອມຕໍ່ສຳເລັດ!')
  connection.end()
})