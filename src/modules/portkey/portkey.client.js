import { ERROR_CODE } from "../../constants/error.constants.js";
import { HTTP_STATUS } from "../../constants/http-status.constants.js";
import { AppError } from "../../utils/app-error.util.js";
import { PORTKEY_TIMEOUT_MILLISECONDS } from "./constants/portkey.constants.js";
import { portkeySdk } from "./portkey.sdk.js";

export class PortkeyClient {
  createPromptCompletion = async ({ promptId, variables }) => {
    const abortController = new AbortController();
    const timeout = setTimeout(
      () => abortController.abort(),
      PORTKEY_TIMEOUT_MILLISECONDS,
    );

    try {
      return await portkeySdk.prompts.completions.create(
        {
          promptID: promptId,
          variables,
        },
        undefined,
        { signal: abortController.signal },
      );
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      if (abortController.signal.aborted) {
        throw new AppError("The AI provider timed out", {
          statusCode: HTTP_STATUS.GATEWAY_TIMEOUT,
          code: ERROR_CODE.AI_PROVIDER_TIMEOUT,
          cause: error,
        });
      }

      if (error instanceof SyntaxError) {
        throw new AppError("The AI provider returned an invalid response", {
          statusCode: HTTP_STATUS.BAD_GATEWAY,
          code: ERROR_CODE.AI_RESPONSE_INVALID,
          cause: error,
        });
      }

      if (error?.status) {
        throw this.toProviderError(error.status);
      }

      throw new AppError("The AI provider could not be reached", {
        statusCode: HTTP_STATUS.BAD_GATEWAY,
        code: ERROR_CODE.AI_PROVIDER_ERROR,
        cause: error,
      });
    } finally {
      clearTimeout(timeout);
    }
  };

  toProviderError = (status) => {
    if (
      status === HTTP_STATUS.UNAUTHORIZED ||
      status === HTTP_STATUS.FORBIDDEN
    ) {
      return new AppError("The AI provider configuration is invalid", {
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        code: ERROR_CODE.AI_CONFIGURATION_ERROR,
      });
    }

    return new AppError("The AI provider could not complete the request", {
      statusCode: HTTP_STATUS.BAD_GATEWAY,
      code: ERROR_CODE.AI_PROVIDER_ERROR,
    });
  };
}
