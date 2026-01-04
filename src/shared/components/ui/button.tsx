import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ComponentSize, ComponentVariant } from '../types';

import styled from 'styled-components';

type ButtonVariant = ComponentVariant | 'text';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    size?: ComponentSize;
    variant?: ButtonVariant;
    children: ReactNode;
}

const Wrapper = styled.button<{
    $size: ComponentSize;
    $variant: ButtonVariant;
}>`
    color: ${({ $variant }) =>
        $variant === 'contained' ? 'var(--background)' : 'var(--foreground)'};
    background-color: ${({ $variant }) =>
        $variant === 'contained' ? 'var(--foreground)' : 'transparent'};
    border: ${({ $variant }) =>
        $variant === 'outlined' ? '1px solid var(--foreground)' : 'none'};
    font-size: ${({ $size }) =>
        $size === 'sm' ? '12px' : $size === 'md' ? '16px' : '20px'};
    padding: ${({ $size }) => ($size === 'lg' ? '16px 32px' : '12px 20px')};

    width: fit-content;
    display: flex;
    align-items: center;
    cursor: pointer;
    outline: none;
    border-radius: 5px;
    transition: background-color 200ms ease-in-out;

    &:hover {
        background-color: ${({ $variant }) =>
            $variant === 'contained'
                ? 'rgb(from var(--foreground) r g b / 90%)'
                : 'var(--background)'};
    }
`;

export const Button = ({
    variant = 'contained',
    size = 'md',
    children,
    ...props
}: Props) => {
    return (
        <Wrapper $variant={variant} $size={size} {...props}>
            {children}
        </Wrapper>
    );
};
