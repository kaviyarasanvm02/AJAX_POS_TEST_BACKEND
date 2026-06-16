const { generateHash } = require('./app/utils/bcrypt.util');
const fs = require('fs');

const run = async () => {
    const plainText = "Ajax@1234";
    const newHash = await generateHash(plainText);
    fs.writeFileSync('new_hash.txt', newHash);
    console.log("Hash written to new_hash.txt");
};

run();
