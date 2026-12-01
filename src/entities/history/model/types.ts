export type HistoryBodyItem = Record<string, string>;

export type HistoryHeaderItem = {
  key: string;
  value: string;
};

export type historyEntryType = {
  id?: number | string;
  method: string;
  endpoint: string;
  status: string | number;
  duration: string | number;
  size: string | number;
  time: string;
  body?: unknown | null;
  headers?: HistoryHeaderItem[] | null;
  data: unknown | null;
};
