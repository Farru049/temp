const fs = require('fs');
const path = require('path');
const csv = require('csvtojson');

const csvFilePath = path.join(__dirname, '../src/Hackathon Data.csv');
const jsonFilePath = path.join(__dirname, '../src/data/hackathonData.json');

csv()
  .fromFile(csvFilePath)
  .then((jsonObj) => {
    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonObj, null, 2));
    console.log('CSV converted to JSON and saved to', jsonFilePath);
  });
