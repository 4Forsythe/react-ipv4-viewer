import { useState } from 'react';
import {
    Button,
    CountryFlagIcon,
    Input,
    Skeleton,
    Typography,
} from '@/shared/components';
import type { IpInfoEntity } from '@/entities/ip-info';

import styled from 'styled-components';

interface Props {
    ipInfo?: IpInfoEntity;
    isLoading?: boolean;
    setIpAddress: (query: string) => void;
}

const Wrapper = styled.div`
    width: 100%;
    margin: 56px 0;
    gap: 36px;
    display: flex;
    align-items: center;
    flex-direction: column;
`;

const StyledSkeleton = styled(Skeleton)`
    width: 420px;
    height: 72px;
`;

const TypographyContainer = styled.div`
    gap: 16px;
    display: flex;
    align-items: center;
`;

const InputContainer = styled.div`
    width: 100%;
    gap: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const GrowedInput = styled(Input)`
    flex: 1;
    max-width: 678px;
`;

export const IpInfoHeader = ({ ipInfo, isLoading, setIpAddress }: Props) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = () => {
        const value = inputValue.toLowerCase().trim();

        if (value === ipInfo?.query) return;

        setIpAddress(value);
    };

    const handlePressEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSubmit();
    };

    return (
        <Wrapper>
            {isLoading ? (
                <StyledSkeleton />
            ) : (
                <TypographyContainer>
                    {ipInfo && ipInfo.countryCode && (
                        <CountryFlagIcon
                            size="md"
                            countryCode={ipInfo.countryCode}
                            alt={ipInfo.country}
                        />
                    )}

                    <Typography variant="h1">
                        {ipInfo?.query ?? 'xxx.xxx.xxx.xxx'}
                    </Typography>
                </TypographyContainer>
            )}

            <InputContainer>
                <GrowedInput
                    vairant="outlined"
                    value={inputValue}
                    onKeyDown={handlePressEnter}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter some IP address or domain"
                />

                <Button onClick={handleSubmit}>Check</Button>
            </InputContainer>
        </Wrapper>
    );
};
