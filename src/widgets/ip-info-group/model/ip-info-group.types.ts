import { IP_INFO_GROUP_LABELS } from './ip-info-group.constants';

export type IpInfoGroupKey = keyof typeof IP_INFO_GROUP_LABELS;

export type IpInfoGroupLabel = (typeof IP_INFO_GROUP_LABELS)[IpInfoGroupKey];
