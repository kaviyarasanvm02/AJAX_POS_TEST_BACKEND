const { comparePassword, generateHash } = require('./app/utils/bcrypt.util');

const run = async () => {
    const plainText = "Ajax@1234";
    const dbHash = "$2b$10$4adN/0NF/qEXImURMnuxEeLiaUTvzxqlCcT603oZmthJYzp9bG2qq";

    console.log(`Checking password: "${plainText}" against hash: "${dbHash}"`);
    const isMatch = await comparePassword(plainText, dbHash);
    console.log(`Match Result: ${isMatch}`);

    if (!isMatch) {
        console.log("\nGenerating NEW valid hash for 'Ajax@1234'...");
        const newHash = await generateHash(plainText);
        console.log(`NEW HASH: ${newHash}`);
        console.log("Please update the database with this new hash.");
    }
};

run();
