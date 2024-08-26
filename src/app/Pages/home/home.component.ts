import { Component } from '@angular/core';
import { ArticleItemComponent } from '../../Components/article-item/article-item.component';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FlightSearchComponent } from '../../Components/flight-search/flight-search.component';
import { ResultPageComponent } from '../result-page/result-page.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ArticleItemComponent, CommonModule, FlightSearchComponent, ResultPageComponent, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  articlePosts: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('assets/articles.json').subscribe((data) => {
      this.articlePosts = data;
    });
  }
}
