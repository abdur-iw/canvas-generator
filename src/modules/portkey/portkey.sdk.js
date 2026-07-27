import { Portkey } from "portkey-ai";

import { portkeyConfig } from "../../config/portkey.config.js";
import { PORTKEY_TIMEOUT_MILLISECONDS } from "./constants/portkey.constants.js";

export const portkeySdk = new Portkey({
  apiKey: portkeyConfig.apiKey,
  requestTimeout: PORTKEY_TIMEOUT_MILLISECONDS,
});

portkeySdk.maxRetries = 0;
