import { api } from '@/shared/api';
import { ALL_FIELDS } from './ip-info.constants';
import type { GetIpInfoResponse } from './ip-info.responses';

export const IpInfoService = {
    getInfo: async (query?: string): Promise<GetIpInfoResponse> => {
        const res = await api.get<GetIpInfoResponse>(
            query ? `/${query}` : '/',
            {
                params: {
                    fields: ALL_FIELDS.join(','),
                },
            }
        );

        return res.data;
    },
};
