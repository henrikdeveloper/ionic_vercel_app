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

    addFavorite(book: Book): void {
        const favorites = this.getFavorites();
        // Avoid duplicates if necessary, though not explicitly required, it's good practice.
        // However, requirements say "add to favorites", not "toggle".
        // I'll check by originalTitle to avoid exact duplicates.
        const exists = favorites.some(b => b.originalTitle === book.originalTitle);
        if (!exists) {
            favorites.push(book);
            localStorage.setItem(this.storageKey, JSON.stringify(favorites));
        }
    }

    isFavorite(book: Book): boolean {
        const favorites = this.getFavorites();
        return favorites.some(b => b.originalTitle === book.originalTitle);
    }
}
