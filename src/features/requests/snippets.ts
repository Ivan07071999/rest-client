import CodeGenerator from 'postman-code-generators';
import sdk, { HeaderDefinition, RequestDefinition } from 'postman-collection';

export function getSnippet(
  currUrl: string,
  currMethod: string,
  currLang: string,
  currReqMeth: string,
  bodyContent: object | string | null = null,
  headers: HeaderDefinition[]
): Promise<string> {
  return new Promise((resolve, reject) => {
    let body;

    if (typeof bodyContent === 'object' && bodyContent !== null) {
      try {
        const jsonString = JSON.stringify(bodyContent, null, 2);
        body = {
          mode: 'raw',
          raw: jsonString,
        };
      } catch (error) {
        console.error('Failed to stringify object:', error);
        reject(new Error('Provided body object cannot be converted to JSON.'));
        return;
      }
    }
    else if (typeof bodyContent === 'string' && bodyContent.trim() !== '') {
      body = {
        mode: 'raw',
        raw: bodyContent,
      };
    }
    else {
      body = undefined;
    }

    const requestOptions: RequestDefinition = {
      url: currUrl,
      method: currMethod,
      header: headers,
      body,
    };

    const request = new sdk.Request(requestOptions);

    CodeGenerator.convert(
      currLang,
      currReqMeth,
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
