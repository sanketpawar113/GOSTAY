const mongoose = require("mongoose");
const initData = require("./data.js");
const listing = require("../models/listing.js");


async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/GOTRAVEL");
}
main()
.then((res)=>{
    console.log("connection successfull");
})
.catch((err)=>{
    conaole.log(err);
})


const initDB = async ()=>{
    await listing.deleteMany({});
    //listing owner Authorisation
    initData.data = initData.data.map((obj)=> ({...obj, owner : "690360c4ce35c4ceb099a7d1"}))
    await listing.insertMany(initData.data)
    console.log("data was initialize");
}

initDB();