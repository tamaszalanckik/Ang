import { Routes } from '@angular/router';
import { Login } from '../pages/login/login';
import { Logout } from '../pages/logout/logout';
import { NotFound } from '../pages/not-found/not-found';
import { Home } from '../pages/home/home';
import { authGuard } from '../guard/auth-guard';
import { Admin } from '../pages/admin/admin';

export const routes: Routes = [
    {
        path: "", component: Home
    },
    {
        path: "login", component: Login
    },
    {
        path: "logout", component: Logout
    },
    {
        path: "admin", canActivate: [authGuard], component: Admin
    },
    {
        path: "**", component: NotFound
    }
];
