import session from "express-session";
import MongoStore from "connect-mongo";

const sessionConfig = session({
  name: "renomate.sid",

  secret: process.env.SESSION_SECRET,

  resave: false,
  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: "sessions",
  }),

  cookie: {
    httpOnly: true,
    secure: false, // set true only in HTTPS (production)
    maxAge: 1000 * 60 * 60 * 24, // 1 day
  },
});

export default sessionConfig;
