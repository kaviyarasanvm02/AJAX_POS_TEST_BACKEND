require('dotenv').config();
const dbHelper = require('./app/helper/db.js');
const { dbCreds } = require('./app/config/hana-db.js');

async function testQuotationQuery() {
    try {
        const query = `
            SELECT T0."DocNum", T0."DocEntry",
            T1."LineNum", T1."ItemCode", ITM."ItemName", T1."LineStatus", T1."FreeTxt" "FreeText",
            T1."Quantity", T1."OpenQty", T1."Price", T1."DiscPrcnt" "DiscountPercent", T1."unitMsr" "UomCode", T1."VatGroup",
            T1."WhsCode", T1."VatPrcnt" "TaxPercent", T1."VatSum" "TaxLocal", T1."VatSumFrgn" "TaxForeign",
            T1."LineTotal", T1."U_ReturnedQty", T1."U_RemainingOpenQty", T1."PriceBefDi" "PriceBeforDiscount",
            ITM."validFor",
            (SELECT E."ItmsGrpNam" FROM  ${dbCreds.CompanyDB}.OITB E
                WHERE E."ItmsGrpCod"=ITM."ItmsGrpCod") AS "ItmsGrpName", 
            ITM."ItmsGrpCod", ITM."ManSerNum", ITM."ManBtchNum",
            ITM."U_FCCC" AS "FCCCItem"
          FROM ${dbCreds.CompanyDB}.OQUT T0
            INNER JOIN ${dbCreds.CompanyDB}.QUT1 T1 ON T0."DocEntry" = T1."DocEntry"
            INNER JOIN ${dbCreds.CompanyDB}.OITM ITM ON T1."ItemCode" = ITM."ItemCode"
          WHERE T0."DocNum" = 4002939
        `;
        const result = await dbHelper.executeWithValues(query);
        console.log("Result:", result);
    } catch (err) {
        console.error("Error:", err);
    }
}

testQuotationQuery();
