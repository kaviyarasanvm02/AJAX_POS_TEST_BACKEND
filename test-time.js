require('dotenv').config();
console.log("HANA HOST IS:", process.env.HANA_HOST);
const dbHelper = require('./app/helper/db.js');
const { dbCreds } = require('./app/config/hana-db.js');

async function testHana() {
    try {
        const result = await dbHelper.executeWithValues('SELECT TOP 1 * FROM ' + dbCreds.CompanyDB + '.OINV ORDER BY "DocEntry" DESC');
        console.log(Object.keys(result[0]).filter(k => k.toLowerCase().includes('time') || k.toLowerCase().includes('ts')));
        console.log("DocTime:", result[0].DocTime, "CreateTS:", result[0].CreateTS, "CreateTime:", result[0].CreateTime);
    } catch (err) {
        console.error(err);
    }
}
testHana();
