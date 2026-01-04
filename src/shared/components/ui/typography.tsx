import type { ElementType, PropsWithChildren } from 'react';

import styled from 'styled-components';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'p' | 'span';

interface Props extends PropsWithChildren {
    variant?: TypographyVariant;
    as?: ElementType;
    className?: string;
}

const getTag = (variant: TypographyVariant) => {
    switch (variant) {
        case 'h1':
        case 'h2':
        case 'h3':
        case 'h4':
        case 'h5':
            return variant;
        case 'span':
            return 'span';
        default:
            return 'p';
    }
};

const Wrapper = styled(({ variant = 'p', as, ...props }: Props) => {
    const Tag = as || getTag(variant);
    return <Tag {...props} />;
})`
    margin: 0;
    padding: 0;
    width: fit-content;

    ${({ variant }) => {
        switch (variant) {
            case 'h1':
                return `
                font-size: 48px;
                font-weight: 700;`;
            case 'h2':
                return `
                font-size: 32px;
                font-weight: 700;`;
            case 'h3':
                return `
                font-size: 24px;
                font-weight: 700;`;
            case 'span':
                return `
                font-size: 14px;
                font-weight: 400;`;
            default:
                return `
                font-size: 15px;
                font-weight: 400;`;
        }
    }}
`;

export const Typography = ({ variant = 'p', children, className }: Props) => {
    return (
        <Wrapper variant={variant} className={className}>
            {children}
        </Wrapper>
    );
};
