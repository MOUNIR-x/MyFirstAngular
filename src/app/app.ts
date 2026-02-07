import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Personne } from './classes/personne';
import { JsonPipe, NgForOf, NgIf } from '@angular/common'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe, NgForOf, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Welcome to Angular';
  pers:Personne = new Personne(1,"viny","10");
  tab : number[]=[2,6,8,20,15];
  direBonjour(): string{
    return 'Bonjour Angular';

  }
  texte: string = 'VINY10';
  personnes : Array<Personne>=[
    new Personne(1,"a","10"),
    new Personne(15,"b","10"),
    new Personne(12,"c","10"),
    new Personne(14,"d","10"),
    new Personne(5,"e","10")
  ]
}
