import { IpInfoMapper } from '@/entities/ip-info';
import { IpInfoService } from '@/shared/api';

export async function fetchIpInfo(query?: string) {
    const res = await IpInfoService.getInfo(query);

    const mappedIpInfo = IpInfoMapper.mapDtoToEntity(res);

    return mappedIpInfo;
}
