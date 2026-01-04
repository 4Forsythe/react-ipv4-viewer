import type { IpInfoDto } from '@/shared/api';
import type { IpInfoEntity } from './ip-info.entity';

export const IpInfoMapper = {
    mapDtoToEntity: (data: IpInfoDto): IpInfoEntity => {
        return { ...data };
    },
};
