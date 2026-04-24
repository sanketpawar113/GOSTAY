const mongoose = require("mongoose");
const initData = require("./data.js");
const listing = require("../models/listing.js");

const MONGO_URL =
  process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/GOTRAVEL";

async function main() {
    await mongoose.connect(MONGO_URL);
}
main()
.then((res)=>{
    console.log("connection successfull");
})
.catch((err)=>{
    console.log(err);
})


const initDB = async ()=>{
    await listing.deleteMany({});
    //listing owner Authorisation
    initData.data = initData.data.map((obj)=> ({...obj, owner : "690360c4ce35c4ceb099a7d1"}))
    await listing.insertMany(initData.data)
    console.log("data was initialize");
}

initDB();