const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js")

const listingSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
   image: {
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae", 
        },
        filename: {
            type: String,
            default: "default-listing",
        },
    },

    price : {
        type : Number,
        required : true,
    },
    location : {
        type : String,
        required : true,
    },
    country : {
        type : String,
        required : true,
    },
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "review",
        }
    ],
    owner : {
        type : Schema.Types.ObjectId,
        ref : "User",
    },

})

//post mongoose middleware
listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing.reviews.length){
        await Review.deleteMany({_id : {$in : listing.reviews}});
    }
})

const Listing = mongoose.model("Listing",listingSchema)

module.exports = Listing;