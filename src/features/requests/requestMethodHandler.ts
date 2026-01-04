import { useLazyFetchByUrlQuery } from '@/shared/services/getData';
import { useDeleteResourceMutation } from '@/shared/services/deleteData';
import { useDynamicPatchMutation } from '@/shared/services/patchData';
import { useDynamicPostMutation } from '@/shared/services/postAPI';
import { useDynamicPutMutation } from '@/shared/services/putData';
import { Headers } from '@/shared/store/reducers/headerItemsSlice';

export interface ApiResult {
  status: number | string;
  payload: unknown;
}

interface IApiError {
  status?: string;
  data: unknown;
  error?: {
    error?: {
      payload?: unknown;
      status?: number | string;
    };
  };
}

export type QueryResult = {
  data?: ApiResult;
  error?: {
    error?: {
      payload?: unknown;
      status: number | string;
    };
  };
  isError: boolean;
  isSuccess: boolean;
  isLoading: boolean;
  isUninitialized: boolean;
  requestId: string;
  fulfilledTimeStamp?: number;
  startedTimeStamp?: number;
  meta?: unknown;
};

type ParamsType = {
  url: string;
  headers: Headers[];
  body: string;
};

export const HandleRequestMethod = () => {
  const [fetchData] = useLazyFetchByUrlQuery();
  const [deleteResource] = useDeleteResourceMutation();
  const [postData] = useDynamicPostMutation();
  const [putData] = useDynamicPutMutation();
  const [patchData] = useDynamicPatchMutation();

  const actionsMap = new Map<
    string,
    (url: string, params: ParamsType) => Promise<QueryResult | unknown>
      >([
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
  ): Promise<QueryResult | unknown> => {
    const action = actionsMap.get(method);

    if (!action) {
      throw new Error(`Method ${method} not implemented`);
    }

    return await action(url, params);
  };

  return { executeRequest };
};
