import React from 'react';
import { PageTitleContainer, TitleContainer, TitleLine, PageTitle } from './style';

export default function PagesTitle({ title }) {
    return (
        <PageTitleContainer>
            <TitleContainer>
                <TitleLine />
                <PageTitle>{title}</PageTitle>
                <TitleLine />
            </TitleContainer>
        </PageTitleContainer>
    );
}