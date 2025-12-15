import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Navbar , Footer , Home ,About, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
}
  