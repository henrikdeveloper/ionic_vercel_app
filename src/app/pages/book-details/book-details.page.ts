import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Book } from '../../services/potter.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-book-details',
  templateUrl: './book-details.page.html',
  styleUrls: ['./book-details.page.css'],
  standalone: false,
})
export class BookDetailsPage implements OnInit {
  book: Book | null = null;

  constructor(
    private router: Router,
    private favoritesService: FavoritesService,
    private alertController: AlertController
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.book = navigation.extras.state['book'];
    }
  }

  ngOnInit() {
    if (!this.book) {
      // Fallback if accessed directly or state lost
      this.router.navigate(['/home']);
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  async addToFavorites() {
    if (this.book) {
      const added = this.favoritesService.addFavorite(this.book);

      if (added) {
        const alert = await this.alertController.create({
          header: 'Sucesso',
          message: 'Livro adicionado aos favoritos!',
          buttons: ['OK']
        });
        await alert.present();
      } else {
        const alert = await this.alertController.create({
          header: 'Atenção',
          message: 'Este livro já está nos seus favoritos.',
          buttons: ['OK']
        });
        await alert.present();
      }
    }
  }
}
