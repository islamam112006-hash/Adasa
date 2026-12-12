import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import blogData from '../../../../public/assets/data/posts.json';
import { Post } from '../../models/blog';
import { ArabicDatePipe } from '../../pipes/arabic-date.pipe';

@Component({
  selector: 'app-post',
  imports: [RouterLink, ArabicDatePipe],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
})
export class PostComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly posts: Post[] = blogData.posts;
  private readonly routeParameters = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  public readonly post = computed(() => {
    const slug = this.routeParameters().get('slug');
    return this.posts.find((post) => post.slug === slug);
  });
  public readonly contentSections = computed(() => {
    const post = this.post();
    return post ? this.parsePostContent(post.content) : [];
  });
  public readonly relatedPosts = computed(() => {
    const currentPost = this.post();
    return currentPost
      ? this.posts
          .filter((post) => post.category === currentPost.category && post.id !== currentPost.id)
          .slice(0, 3)
      : [];
  });
  // Replace invalid article URLs so browser history does not return to the same missing slug.
  private readonly redirectToNotFoundForMissingPost = effect(() => {
    const slug = this.routeParameters().get('slug');
    if (slug !== null && !this.post()) {
      this.router.navigateByUrl('/not-found', { replaceUrl: true });
    }
  });

  private parsePostContent(markdownContent: string): { title: string; content: string }[] {
    // Text before the first heading is the introduction; later chunks become titled sections.
    const markdownSections = markdownContent.split(/##\s+/);
    const introduction = markdownSections.shift()?.trim();

    const contentSections = markdownSections.map((markdownSection) => {
      const sectionLines = markdownSection.split('\n');
      const title = sectionLines[0].trim();
      const content = sectionLines.slice(1).join('\n').trim();
      return { title, content };
    });

    if (introduction) {
      contentSections.unshift({ title: 'المقدمة', content: introduction });
    }

    return contentSections;
  }
}
