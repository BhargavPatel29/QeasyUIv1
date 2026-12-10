// How Select / MultiSelect load options from `asyncUrl`.
// Default: the browser's fetch. An app can plug in its own client (axios with
// login headers, encryption, base URL...) once at startup with setRequest().

export type RequestParams = Record<string, unknown>;
export type RequestFn = (url: string, params: RequestParams) => Promise<{ data: unknown }>;

const fetchRequest: RequestFn = async (url, params) => {
    const target = new URL(url, window.location.origin);
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) target.searchParams.set(key, String(value));
    });
    const res = await fetch(target);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return { data: await res.json() };
};

let requestFn: RequestFn = fetchRequest;

/** Use your own API client, e.g. setRequest((url, params) => axiosApi.get(url, { params })) */
export const setRequest = (fn: RequestFn) => {
    requestFn = fn;
};

// Same call shape as axios — api.get(url, { params }) → { data } — so the components didn't need to change
export const api = {
    get: (url: string, options: { params: RequestParams }) => requestFn(url, options.params),
};
