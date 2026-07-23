export class PortkeyResponseMapper {
  toPromptCompletion = (responsePayload) => {
    const completion = responsePayload?.body ?? responsePayload;
    const choice = completion?.choices?.[0];

    return {
      content: choice?.message?.content,
      model: completion?.model ?? null,
      usage: completion?.usage ?? null,
    };
  };
}
