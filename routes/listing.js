const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedin,isOwner,validatelisting} = require("../middlewares/middleware.js")
const listingController = require("../controllers/listing.js")

// clout storage
const {storage} = require("../cloudConfig.js")
// for uplote image
const multer = require("multer");
const upload = multer({storage})



//listing

//router.rout
router
.route("/")
.get(wrapAsync(listingController.index))//index routing
.post(isLoggedin,validatelisting,upload.single('newlisting[image]'),wrapAsync(listingController.createlistingpost));//create rout post 


//new create
router.get("/new",isLoggedin,listingController.rendernewform)

//edit put
router.get("/:id/edit",isLoggedin,isOwner,wrapAsync(listingController.editlistingform));


// router.rout
router
.route("/:id")
.get(wrapAsync(listingController.showlisting))//show rout
.put(isLoggedin,isOwner,validatelisting,upload.single('newlisting[image]'),wrapAsync(listingController.updateputlisting))//update
.delete(isLoggedin,isOwner,wrapAsync(listingController.deletelisting));//DELETE ROUTE


module.exports = router;