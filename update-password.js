require("dotenv").config();
const dbHelper = require('./app/helper/db');
const { dbCreds } = require('./app/config/hana-db');

const newHash = "$2b$10$Rzblr6Bxh77r/hIA/77f6eKSpUNccqes5a6XK7aMqO9nNh8IXGrDq";
const userCode = "POS";

console.log("Target Database:", dbCreds.CompanyDB);

const updateQuery = `UPDATE ${dbCreds.CompanyDB}.OUSR SET "U_PortalPassword" = ? WHERE "USER_CODE" = ?`;

console.log("Executing Query:", updateQuery);
console.log("Values:", [newHash, userCode]);

try {
    // executeWithValues appears to be synchronous based on existing codebase usage
    const result = dbHelper.executeWithValues(updateQuery, [newHash, userCode]);
    console.log("Update executed successfully. Result (Rows Affected):", result);
} catch (err) {
    console.error("Error updating password:", err);
}
