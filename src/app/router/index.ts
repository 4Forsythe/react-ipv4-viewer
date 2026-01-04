import { createBrowserRouter } from 'react-router';

import { IpInfoPage } from '@/pages';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: IpInfoPage,
    },
]);
