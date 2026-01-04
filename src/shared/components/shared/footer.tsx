import { SITE_NAME } from '@/shared/constants';
import { Typography } from '../ui';

import styled from 'styled-components';

const Wrapper = styled.footer`
    margin: 0 auto;
    width: 100%;
    max-width: 860px;
    padding: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const StyledTypography = styled(Typography)`
    color: rgb(from var(--foreground) r g b / 70%);
`;

export const Footer = () => {
    return (
        <Wrapper>
            <StyledTypography variant="span">{`${SITE_NAME} © ${new Date().getFullYear()}`}</StyledTypography>
        </Wrapper>
    );
};
