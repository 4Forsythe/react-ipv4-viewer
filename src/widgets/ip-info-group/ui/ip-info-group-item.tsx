import { memo } from 'react';
import { Typography } from '@/shared/components';
import type { IpInfoGroupItemProps } from '../model';

import styled from 'styled-components';

const Wrapper = styled.div`
    display: grid;
    align-items: center;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1px solid rgb(from var(--foreground) r g b / 15%);

    &:hover {
        background-color: rgb(from var(--foreground) r g b / 5%);
    }
`;

const Cell = styled.div`
    padding: 8px;
`;

export const IpInfoGroupItem = memo(
    ({ label, value }: IpInfoGroupItemProps) => {
        return (
            <Wrapper>
                <Cell>
                    <Typography>{label}</Typography>
                </Cell>

                <Cell>
                    <Typography>{value}</Typography>
                </Cell>
            </Wrapper>
        );
    }
);
