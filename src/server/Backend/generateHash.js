const bcrypt = require('bcrypt');

const plainPassword = 'sanjusamson';
const hashed = bcrypt.hashSync(plainPassword, 10);
console.log('Hashed password:', hashed);
