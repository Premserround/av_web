import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';

export const routes: Routes = [
    { path: 'register', component: Register },
    { path: '', component: Login },
    { path: 'home', component: Home },
];
