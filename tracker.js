const fs = require("fs");
const path = require("path");
const filepath =  path.join(__dirname, "data", "parcels.csv");
const parcelId = process.argv[2];

if(!parcelId){
console.log("Enter a Parcel ID.");
process.exit(1);
}

const fileContent = fs.readFileSync(filepath, "utf8");
const lines = fileContent.trim().split("\n");
const parcels = lines.slice(1).map(line =>
{
const[id, customer, status, location] = line.split(",");
return {id, customer, status, location}
})

const parcel = parcels.find(
p => p.id.toLowerCase() === parcelId.toLowerCase()
);
if (parcel){
console.log("\nSwiftBox Parcel Tracker");
    console.log("-----------------------");
    console.log(`Parcel ID: ${parcel.id}`);
    console.log(`Customer: ${parcel.customer}`);
    console.log(`Status: ${parcel.status}`);
    console.log(`Location: ${parcel.location}`);
} else {
console.log(`Parcel ${parcelId} not found`);
}
