import { environmentConfig } from "./config/environment.config.js";
import { app } from "./app.js";

app.listen(environmentConfig.port, () => {
  console.info(`BMC API listening on port ${environmentConfig.port}`);
});
