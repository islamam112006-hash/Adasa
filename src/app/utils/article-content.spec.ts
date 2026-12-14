import { parseArticleContent } from './article-content';

describe('parseArticleContent', () => {
  it('parses an introduction and titled sections with stable anchors', () => {
    expect(
      parseArticleContent(
        'Introduction text\n\n## First section\n\nFirst section body\n\n## Second section\nSecond body',
      ),
    ).toEqual([
      { kind: 'introduction', content: 'Introduction text' },
      {
        kind: 'section',
        id: 'section-1',
        number: 1,
        title: 'First section',
        content: 'First section body',
      },
      {
        kind: 'section',
        id: 'section-2',
        number: 2,
        title: 'Second section',
        content: 'Second body',
      },
    ]);
  });

  it('parses headings without an introduction and handles Windows line endings', () => {
    expect(parseArticleContent('## First section\r\nSection body')).toEqual([
      {
        kind: 'section',
        id: 'section-1',
        number: 1,
        title: 'First section',
        content: 'Section body',
      },
    ]);
  });

  it('returns no blocks for empty content', () => {
    expect(parseArticleContent(' \n\n')).toEqual([]);
  });
});
