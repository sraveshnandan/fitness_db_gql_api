import os from "os";
import { StatusSecret } from "../config";
import { GraphQLError } from "graphql";

type NextFunction = () => void;
// Function to authenticate Server Credential
const Authenticate = async (secretKey: string, next: NextFunction) => {
  if (secretKey === "hi") {
    return next();
  }
  return new GraphQLError("Invalid Api key.");
};

// Function to Get system information
const StatusInfo = (secret: string) => {
  const bytesToGB = (bytes) => {
    return (bytes / Math.pow(1024, 3)).toFixed(2);
  };
  const data = {
    os: os.hostname(),
    arch: os.arch(),
    platform: os.platform(),
    release: os.release(),
    machine: os.machine(),
    memory: bytesToGB(os.totalmem()) + " " + "GB",
    uptime: os.uptime(),
    user: os.userInfo(),
    network: os.networkInterfaces().lo[0],
  };
  if (secret !== StatusSecret) {
    return null;
  }
  return data;
};

const landingPage = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Fitness DB - workouts for you</title>
  </head>
  <body>
    
  </body>
</html>`;
export { Authenticate, StatusInfo, landingPage };
