import { useCallback, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { formatPrimitiveToString } from '@/shared/utils';
import {
    IpInfoHeader,
    IP_INFO_GROUP_LABELS,
    IpInfoGroup,
    type IpInfoGroupKey,
    type IpInfoGroupItemProps,
} from '@/widgets';
import { fetchIpInfo } from '@/features/ip-info';
import { Container, Footer, Skeleton } from '@/shared/components';
import type { IpInfoEntity } from '@/entities/ip-info';

import styled from 'styled-components';

const Wrapper = styled.section`
    padding: 64px 20px;
    flex-grow: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
`;

const Main = styled.div`
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
`;

const MainSkeleton = styled(Skeleton)`
    margin: 0 auto;
    width: 100%;
    max-width: 860px;
    height: 100%;
    flex: 1;
`;

export function IpInfoPage() {
    const [query, setQuery] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['ip-info', query],
        queryFn: () => fetchIpInfo(query),
        refetchOnWindowFocus: false,
    });

    const generateGroupItems = useCallback(
        (
            entity: IpInfoEntity,
            keys: IpInfoGroupKey[]
        ): IpInfoGroupItemProps[] => {
            return keys.map((key) => ({
                label: IP_INFO_GROUP_LABELS[key],
                value: formatPrimitiveToString(entity[key]) || '—',
            }));
        },
        []
    );

    return (
        <Container>
            <Wrapper>
                <IpInfoHeader
                    ipInfo={data}
                    isLoading={isLoading}
                    setIpAddress={setQuery}
                />

                <Main>
                    {isLoading ? (
                        <MainSkeleton />
                    ) : (
                        data && (
                            <IpInfoGroup
                                title="IP Address Information"
                                items={generateGroupItems(
                                    data,
                                    Object.keys(
                                        IP_INFO_GROUP_LABELS
                                    ) as IpInfoGroupKey[]
                                )}
                            />
                        )
                    )}
                </Main>
            </Wrapper>

            <Footer />
        </Container>
    );
}
