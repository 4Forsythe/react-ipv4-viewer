import type { ImgHTMLAttributes } from 'react';
import { FLAGS_API_URL } from '@/shared/constants';

import styled from 'styled-components';

type CountryFlagIconSize = 'sm' | 'md';
type CountryFlagIconVariant = 'flat' | 'shiny';

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
    countryCode: string;
    size?: CountryFlagIconSize;
    variant?: CountryFlagIconVariant;
}

const SIZE_VALUES = {
    sm: 32,
    md: 64,
} as const;

const Image = styled.img<{ $size: CountryFlagIconSize }>`
    width: ${({ $size }) => SIZE_VALUES[$size]}px;
    height: ${({ $size }) => SIZE_VALUES[$size]}px;
`;

export const CountryFlagIcon = ({
    countryCode,
    variant = 'flat',
    size = 'sm',
    ...props
}: Props) => {
    return (
        <Image
            $size={size}
            src={`${FLAGS_API_URL}/${countryCode}/${variant}/${SIZE_VALUES[size]}.png`}
            {...props}
        />
    );
};
