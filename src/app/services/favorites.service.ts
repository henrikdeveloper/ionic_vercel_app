import { Injectable } from '@angular/core';
import { Book } from './potter.service';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {
    private storageKey = 'favoritesBooks';

    constructor() { }

    getFavorites(): Book[] {
        const favorites = localStorage.getItem(this.storageKey);
        if (!favorites) {
            return [];
        }
        try {
            return JSON.parse(favorites);
        } catch (e) {
            console.error('Error parsing favorites', e);
            return [];
        }
    }

    addFavorite(book: Book): boolean {
        const favorites = this.getFavorites();
        const exists = favorites.some(b => b.originalTitle === book.originalTitle);
        if (!exists) {
            favorites.push(book);
            localStorage.setItem(this.storageKey, JSON.stringify(favorites));
            return true;
        }
        return false;
    }

    removeFavorite(book: Book): void {
        let favorites = this.getFavorites();
        favorites = favorites.filter(b => b.originalTitle !== book.originalTitle);
        localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    }

    isFavorite(book: Book): boolean {
        const favorites = this.getFavorites();
        return favorites.some(b => b.originalTitle === book.originalTitle);
    }
}
