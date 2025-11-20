import dotenv from "dotenv";
dotenv.config();

const Port = process.env.PORT;
const MongoDbUri = process.env.MONGODB_URI;
const StatusSecret = process.env.STATUS_SECRET;
const JWT_SECRET = process.env.JWT_PRIVATE_KEY;
const Rate_limit = process.env.RATE_LIMIT;
const Rate_Limit_Duration = process.env.RATE_LIMIT_DURATION;

export {
  Port,
  MongoDbUri,
  StatusSecret,
  JWT_SECRET,
  Rate_limit,
  Rate_Limit_Duration,
};
