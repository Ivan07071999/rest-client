import { createHistoryEntry, saveHistoryToDataBase } from './requestHelpers';

describe('createHistoryEntry', () => {
  it('builds a history record from a successful response', () => {
    const entry = createHistoryEntry(
      'GET',
      'https://api.test/items',
      {
        isError: false,
        isLoading: false,
        isSuccess: true,
        isUninitialized: false,
        requestId: '1',
        status: 'fulfilled',
        endpointName: 'fetch',
        originalArgs: 'https://api.test/items',
        data: { status: 200, payload: { ok: true } },
        startedTimeStamp: 100,
        fulfilledTimeStamp: 250,
      },
      '{"name":"demo"}',
      [{ key: 'Authorization', value: 'Bearer token' }]
    );

    expect(entry.method).toBe('GET');
    expect(entry.endpoint).toBe('https://api.test/items');
    expect(entry.status).toBe('200');
    expect(entry.duration).toBe('150');
    expect(entry.body).toEqual({ name: 'demo' });
    expect(entry.headers).toEqual([
      { key: 'Authorization', value: 'Bearer token' },
    ]);
    expect(entry.data).toEqual({ ok: true });
    expect(entry.size).toBe(String(JSON.stringify({ ok: true }).length));
    expect(typeof entry.time).toBe('string');
  });

  it('uses fallback values when the request failed', () => {
    const entry = createHistoryEntry(
      'POST',
      'https://api.test/fail',
      {
        isError: true,
        isLoading: false,
        isSuccess: false,
        isUninitialized: false,
        requestId: '2',
        status: 'rejected',
        endpointName: 'post',
        originalArgs: 'https://api.test/fail',
        error: { error: { status: 503 } },
      },
      '',
      null
    );

    expect(entry.status).toBe('503');
    expect(entry.duration).toBe('0');
    expect(entry.data).toEqual({});
    expect(entry.headers).toEqual([]);
    expect(entry.body).toBeUndefined();
  });
});

describe('saveHistoryToDataBase', () => {
  const historyEntry = {
    method: 'GET',
    endpoint: '/test',
    status: '200',
    duration: '10',
    size: '2',
    time: 'now',
    data: {},
    headers: [],
  };

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('posts history to the API', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ saved: true }),
    } as Response);
    globalThis.fetch = fetchMock as typeof fetch;

    const result = await saveHistoryToDataBase(historyEntry, 7);

    expect(fetchMock).toHaveBeenCalledWith('/api/history/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 7, historyEntry }),
    });
    expect(result).toEqual({ saved: true });
  });

  it('throws when the API responds with an error', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Failed to add history' }),
    } as Response) as typeof fetch;

    await expect(saveHistoryToDataBase(historyEntry, 1)).rejects.toThrow(
      'Error saving history'
    );
  });
});