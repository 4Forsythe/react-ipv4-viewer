import { Typography } from '@/shared/components';
import { IpInfoGroupItem } from './ip-info-group-item';
import type { IpInfoGroupItemProps } from '../model';

import styled from 'styled-components';

interface Props {
    title: string;
    items: IpInfoGroupItemProps[];
}

const Wrapper = styled.div`
    margin: 0 auto;
    width: 100%;
    max-width: 860px;
    display: flex;
    flex-direction: column;
`;

const InnerWrapper = styled.div`
    width: 100%;
    flex: 1;
    margin: 32px 0;
    display: flex;
    flex-direction: column;
`;

const StyledTypography = styled(Typography)`
    padding-left: 8px;
    margin-bottom: 16px;
`;

const Content = styled.div`
    width: 100%;
`;

export const IpInfoGroup = ({ title, items }: Props) => {
    return (
        <Wrapper>
            <InnerWrapper>
                <StyledTypography variant="h3">{title}</StyledTypography>

                {items.length > 0 && (
                    <Content>
                        {items.map((item) => (
                            <IpInfoGroupItem
                                key={`${item.label}-${item.value}`}
                                {...item}
                            />
                        ))}
                    </Content>
                )}
            </InnerWrapper>
        </Wrapper>
    );
};
