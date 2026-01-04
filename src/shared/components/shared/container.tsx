import type { PropsWithChildren } from 'react';

import styled from 'styled-components';

const Wrapper = styled.div`
    margin: 0 auto;
    width: 100%;
    max-width: 1280px;
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
`;

export const Container = ({ children }: PropsWithChildren) => {
    return <Wrapper>{children}</Wrapper>;
};
