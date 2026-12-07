import { Routes } from '@angular/router';
import { Beszuras } from '../component/beszuras/beszuras';
import { Table } from '../component/table/table';

export const routes: Routes = [
    {
        path: "",
        component: Table
    },
    {
        path: "beszuras",
        component: Beszuras
    }
];
