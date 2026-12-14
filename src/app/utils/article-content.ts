export interface ArticleIntroduction {
  kind: 'introduction';
  content: string;
}

export interface ArticleSection {
  kind: 'section';
  id: string;
  number: number;
  title: string;
  content: string;
}

export type ArticleContentBlock = ArticleIntroduction | ArticleSection;

export function parseArticleContent(markdown: string): ArticleContentBlock[] {
  const blocks: ArticleContentBlock[] = [];
  let introductionLines: string[] = [];
  let sectionTitle: string | null = null;
  let sectionLines: string[] = [];
  let sectionNumber = 0;

  const appendIntroduction = (): void => {
    const content = introductionLines.join('\n').trim();
    if (content) {
      blocks.push({ kind: 'introduction', content });
    }
    introductionLines = [];
  };

  const appendSection = (): void => {
    if (sectionTitle === null) return;

    sectionNumber += 1;
    blocks.push({
      kind: 'section',
      id: `section-${sectionNumber}`,
      number: sectionNumber,
      title: sectionTitle,
      content: sectionLines.join('\n').trim(),
    });
    sectionTitle = null;
    sectionLines = [];
  };

  for (const line of markdown.split(/\r?\n/)) {
    const heading = /^##\s+(.+?)\s*$/.exec(line);
    if (heading) {
      if (sectionTitle === null) appendIntroduction();
      else appendSection();
      sectionTitle = heading[1].trim();
    } else if (sectionTitle === null) {
      introductionLines.push(line);
    } else {
      sectionLines.push(line);
    }
  }

  if (sectionTitle === null) appendIntroduction();
  else appendSection();

  return blocks;
}
