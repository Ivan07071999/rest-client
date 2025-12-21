import CodeGenerator from 'postman-code-generators';
import sdk, { RequestDefinition } from 'postman-collection';

export function getSnippet(
  currUrl: string,
  currMethod: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    const requestOptions: RequestDefinition = {
      url: currUrl,
      method: currMethod,
      header: [{ key: 'Authorization', value: 'Bearer {{token}}' }],
    };

    const request = new sdk.Request(requestOptions);

    CodeGenerator.convert(
      'javascript',
      'fetch',
      request,
      {},
      (error: Error, snippet: string) => {
        if (error) {
          reject(error);
        } else {
          resolve(snippet);
        }
      }
    );
  });
}
