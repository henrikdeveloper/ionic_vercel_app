import { Component } from '@angular/core';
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

  constructor(private favoritesService: FavoritesService) { }

  ionViewWillEnter() {
    this.favorites = this.favoritesService.getFavorites();
  }
}
