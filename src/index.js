import { appConfig } from "./config/app.config.js";
import { app } from "./app.js";

app.listen(appConfig.port, () => {
  console.info(`BMC API listening on port ${appConfig.port}`);
});
