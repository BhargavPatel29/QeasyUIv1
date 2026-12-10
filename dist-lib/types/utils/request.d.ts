export type RequestParams = Record<string, unknown>;
export type RequestFn = (url: string, params: RequestParams) => Promise<{
    data: unknown;
}>;
/** Use your own API client, e.g. setRequest((url, params) => axiosApi.get(url, { params })) */
export declare const setRequest: (fn: RequestFn) => void;
export declare const api: {
    get: (url: string, options: {
        params: RequestParams;
    }) => Promise<{
        data: unknown;
    }>;
};
