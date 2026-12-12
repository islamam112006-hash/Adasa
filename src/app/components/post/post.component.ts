import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Post } from '../../models/blog';

@Component({
  selector: 'app-post',
  imports: [RouterLink],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
})
export class PostComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly posts: Post[] = blogData.posts;
  public post?: Post;
  public postData?: { title: string; content: string }[];
  public recommendedPosts?: Post[];

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.init(slug ?? undefined);
    });
  }

  private init(slug?: string): void {
    const currentSlug = slug ?? this.route.snapshot.paramMap.get('slug');
    const found = this.posts.find((post) => post.slug === currentSlug);

    if (found) {
      this.post = found;
      this.postData = this.parseContent(this.post.content);
      this.setRecommendedPosts();
    } else {
      this.router.navigateByUrl('/not-found', { replaceUrl: true });
    }
  }

  public formatDate(dateString: string | undefined): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ar-EG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  }

  private parseContent(rawData: string): { title: string; content: string }[] {
    const sections = rawData.split(/##\s+/);
    const intro = sections.shift()?.trim();

    const formattedSections = sections.map((section) => {
      const lines = section.split('\n');
      const title = lines[0].trim();
      const content = lines.slice(1).join('\n').trim();
      return { title, content };
    });

    if (intro) {
      formattedSections.unshift({ title: 'المقدمة', content: intro });
    }

    return formattedSections;
  }

  private setRecommendedPosts(): void {
    this.recommendedPosts = this.posts
      .filter((post) => post.category === this.post?.category && post.id !== this.post?.id)
      .slice(0, 3);
  }
}
