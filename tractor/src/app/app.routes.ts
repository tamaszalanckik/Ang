import { Routes } from '@angular/router';
import { Show } from '../components/show/show';
import { Change } from '../components/change/change';

export const routes: Routes = [
    {
        path: "show",
        component: Show,
    },
    {
        path: "change",
        component: Change,
    },
    {
        path: "**",
        component: Show,
    }
];
