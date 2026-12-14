import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArabicDatePipe } from '../../pipes/arabic-date.pipe';
import { BlogContentService } from '../../services/blog-content.service';
import { ArticleContentBlock, parseArticleContent } from '../../utils/article-content';

@Component({
  selector: 'app-post',
  imports: [RouterLink, ArabicDatePipe],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
})
export class PostComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly posts = inject(BlogContentService).posts;
  private readonly routeParameters = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  public readonly post = computed(() => {
    const slug = this.routeParameters().get('slug');
    return this.posts.find((post) => post.slug === slug);
  });
  public readonly contentSections = computed<ArticleContentBlock[]>(() => {
    const post = this.post();
    return post ? parseArticleContent(post.content) : [];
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

}
