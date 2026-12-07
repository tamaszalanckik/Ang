import { inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class Auth {
    private readonly route = inject(Router);
    private state = signal<boolean>(false);

    public login(){
        return true;
    }

    public loggedIn(){
        return this.state();
    }

    public logout(){
        this.state.set(false);

        this.route.navigate([""]);
    }
}