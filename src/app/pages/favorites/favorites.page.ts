import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { Book } from '../../services/potter.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.css'],
  standalone: false,
})
export class FavoritesPage {
  favorites: Book[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private router: Router
  ) { }

  ionViewWillEnter() {
    this.favorites = this.favoritesService.getFavorites();
  }

  goToDetails(book: Book) {
    this.router.navigate(['/book-details'], {
      state: { book: book }
    });
  }

  removeFavorite(book: Book, event: Event) {
    event.stopPropagation(); // Prevent navigation to details
    this.favoritesService.removeFavorite(book);
    this.favorites = this.favoritesService.getFavorites(); // Refresh list
  }
}
