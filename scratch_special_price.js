require('dotenv').config();
const dbHelper = require('./app/helper/db.js');
const { dbCreds } = require('./app/config/hana-db.js');

async function getWhsBranch() {
    try {
        console.log("Fetching Whs branch...");
        const query = `
            SELECT T0."WhsCode", T0."WhsName", T0."BPLid"
            FROM ${dbCreds.CompanyDB}.OWHS T0
            WHERE T0."WhsCode" = 'L401'
        `;
        const result = await dbHelper.executeWithValues(query);
        console.log("Whs Branch:", JSON.stringify(result, null, 2));
    } catch (err) {
        console.error("Failed to fetch Whs branch:", err);
    }
}

getWhsBranch();
