import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  // Informations de la personne
  info = {
    nom: 'med',
    email: 'med@gmail.com',
    tel: '6543216',
  };

  // Commentaires postés par la personne
  commentaires = [
    { texte: 'A.', date: '04/11/2017:16:46:43' },
    { texte: 'B.', date: '04/11/2017:16:46:43' },
    { texte: 'C.', date: '04/11/2017:16:46:43' },
  ];
}
