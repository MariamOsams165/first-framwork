import { Routes } from '@angular/router';
import { About } from './about/about';
import { Navbar } from './navbar/navbar';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Portfolio } from './portfolio/portfolio';
import { Home } from './home/home';

export const routes: Routes = [
     {path:'home' , component:Home},
    {path: 'about', component:About},
   {path: 'portfolio' , component:Portfolio},
    {path: 'contact', component:Contact},
   
];
