if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/expressErrors.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const bookingRoute = require("./routes/booking");
const dashboardRoute = require("./routes/dashboard");
const adminRoute = require("./routes/admin");

const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// ===================== DATABASE URL =====================
const DB_URL =
  process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/GOTRAVEL";

if (!DB_URL) {
  console.log("❌ MongoDB URL not found");
  process.exit(1);
}

// ===================== MONGODB CONNECTION =====================
async function main() {
  try {
    await mongoose.connect(DB_URL);
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.log("❌ MongoDB Connection Error:", err);
  }
}

main();

// ===================== VIEW ENGINE =====================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// ===================== MIDDLEWARE =====================
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

// ===================== TRUST PROXY (Render) =====================
app.set("trust proxy", 1);

// ===================== SESSION STORE =====================
const store = MongoStore.create({
  mongoUrl: DB_URL,
  crypto: {
    secret: process.env.SECRET || "mysupersecret",
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("❌ Session Store Error:", err);
});

const sessionOptions = {
  store,
  secret: process.env.SECRET || "mysupersecret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  },
};

app.use(session(sessionOptions));
app.use(flash());

// ===================== PASSPORT =====================
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ===================== GLOBAL VARIABLES =====================
app.use((req, res, next) => {
  res.locals.currUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// ===================== ROUTES =====================
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);
app.use("/listings/:id/bookings", bookingRoute);
app.use("/dashboard", dashboardRoute);
app.use("/admin", adminRoute);

// ===================== 404 ERROR =====================
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

// ===================== ERROR HANDLER =====================
app.use((err, req, res, next) => {
  let { status = 500 } = err;
  res.status(status).render("listing/error.ejs", { err });
});

// ===================== SERVER =====================
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});