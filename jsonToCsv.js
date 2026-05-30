const fs = require("fs");
const path = require("path");
const {Parser} = require("json2csv");

//path to json file
const jsonFilePath = path.join(__dirname,"data.json");
//read the JSON file
try{
    const jsonData = fs.readFileSync(jsonFilePath,"utf-8");
    console.log(jsonData);
    const data = JSON.parse(jsonData);
    console.log(data);
    //create a new csv parser
    const json2CsvParser = new Parser();
    const csv =  json2CsvParser.parse(data);
    // write the csv data to file
    const csvFilePath = path.join(__dirname,"convertdData.csv");
    fs.writeFileSync(csvFilePath,csv);
    console.log("conversion successfully");
}catch(error){
console.log("Error reading or converting");
}