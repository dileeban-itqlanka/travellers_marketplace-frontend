import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BlogItemComponent } from '../../Components/blog-item/blog-item.component';
import { CommonModule } from '@angular/common'; // Import CommonModule

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [BlogItemComponent, CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss',
})
export class BlogComponent implements OnInit {
  blogPosts: any[] = [];
  displayedPosts: any[] = [];
  currentPage: number = 1;
  postsPerPage: number = 6; // Adjust the number of posts per page

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('assets/blogs.json').subscribe((data) => {
      this.blogPosts = data;
      this.setPage(1); // Initialize with the first page
    });
  }

  // Set the current page and slice the blogPosts to get displayedPosts
  setPage(page: number): void {
    this.currentPage = page;
    const startIndex = (page - 1) * this.postsPerPage;
    const endIndex = startIndex + this.postsPerPage;
    this.displayedPosts = this.blogPosts.slice(startIndex, endIndex);
  }

  // Determine the total number of pages
  get totalPages(): number {
    return Math.ceil(this.blogPosts.length / this.postsPerPage);
  }

  // Check if a page is active
  isPageActive(page: number): boolean {
    return this.currentPage === page;
  }
}
