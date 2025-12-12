import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PotterService, Book } from '../services/potter.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.css'],
  standalone: false,
})
export class HomePage {
  book: Book | null = null;
  loading = false;

  constructor(
    private potterService: PotterService,
    private router: Router
  ) { }

  ionViewWillEnter() {
    this.loadRandomBook();
  }

  loadRandomBook() {
    this.loading = true;
    this.potterService.getRandomBook().subscribe({
      next: (book) => {
        this.book = book;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching book', err);
        this.loading = false;
      }
    });
  }

  goToDetails() {
    if (this.book) {
      this.router.navigate(['/book-details'], {
        state: { book: this.book }
      });
    }
  }
}
