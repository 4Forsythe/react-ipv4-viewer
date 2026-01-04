import type { InputHTMLAttributes } from 'react';
import type { ComponentSize, ComponentVariant } from '@/shared/components';

import styled from 'styled-components';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    size?: ComponentSize;
    vairant?: ComponentVariant;
}

const Wrapper = styled.input<{
    $size: ComponentSize;
    $variant: ComponentVariant;
}>`
    max-height: 56px;
    background-color: ${({ $variant }) =>
        $variant === 'contained'
            ? 'rgb(from var(--foreground) r g b / 20%)'
            : 'var(--background)'};
    border: ${({ $variant }) =>
        $variant === 'outlined' ? '1px solid var(--foreground)' : 'none'};
    font-size: ${({ $size }) =>
        $size === 'sm' ? '12px' : $size === 'md' ? '16px' : '20px'};
    padding: ${({ $size }) => ($size === 'lg' ? '16px 24px' : '12px 16px')};

    width: fit-content;
    display: flex;
    align-items: center;
    outline: none;
    border-radius: 5px;
    transition: background-color 200ms ease-in-out;
`;

export const Input = ({
    vairant = 'contained',
    size = 'md',
    ...props
}: Props) => {
    return <Wrapper $variant={vairant} $size={size} {...props} />;
};
