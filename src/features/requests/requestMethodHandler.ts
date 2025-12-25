import { FetchBaseQueryError, FetchBaseQueryMeta } from '@reduxjs/toolkit/query';
import { useLazyFetchByUrlQuery } from '@/shared/services/getData';
import { useDeleteResourceMutation } from '@/shared/services/deleteData';
import { useDynamicPatchMutation } from '@/shared/services/patchData';
import { useDynamicPostMutation } from '@/shared/services/postAPI';
import { useDynamicPutMutation } from '@/shared/services/putData';
import { Headers } from '@/shared/store/reducers/headerItemsSlice';

export const HandleRequestMethod = () => {
  const [fetchData] = useLazyFetchByUrlQuery();
  const [deleteResource] = useDeleteResourceMutation();
  const [postData] = useDynamicPostMutation();
  const [putData] = useDynamicPutMutation();
  const [patchData] = useDynamicPatchMutation();

  type ParamsType = {
    url: string;
    headers: Headers[];
    body: string;
  };

  const actionsMap = new Map<
    string,
    (url: string, params: ParamsType) => Promise<any>>([
      ['GET', async (url) => await fetchData(url)],
      ['DELETE', async (url) => await deleteResource(url)],
      ['POST', async (_, params) => await postData(params)],
      ['PUT', async (_, params) => await putData(params)],
      ['PATCH', async (_, params) => await patchData(params)],
    ]);

  const executeRequest = async (
    method: string,
    url: string,
    params: ParamsType
  ) => {
    const action = actionsMap.get(method);

    if (!action) {
      throw new Error(`Method ${method} not implemented`);
    }

    return await action(url, params);
  };

  return { executeRequest };
};
