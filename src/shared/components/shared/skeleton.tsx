import { pulse } from '@/shared/constants';

import styled from 'styled-components';

interface Props {
    className?: string;
}

const Wrapper = styled.div`
    width: 100%;
    height: 100%;
    background-color: rgb(from var(--foreground) r g b / 10%);
    border-radius: 5px;
    animation: ${pulse} 1s infinite ease-in-out;
`;

export const Skeleton = ({ className }: Props) => {
    return <Wrapper className={className} />;
};
