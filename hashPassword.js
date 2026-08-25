const bcrypt = require('bcrypt')

const password = 'employee123'
bcrypt.hash(password, 10).then((hash) => {
  console.log('Hash ຄື:', hash)
})