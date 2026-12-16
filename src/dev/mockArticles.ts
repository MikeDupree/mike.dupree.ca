export const mockArticles: Record<string, string> = {
  'articles/development/building-a-calm-dev-workflow.md': `# Building a calm development workflow

Small, repeatable habits make a development environment easier to return to. Keep scripts discoverable, make failures readable, and leave a short note whenever a decision is not obvious.

## A useful loop

1. Make one focused change.
2. Run the smallest check that can prove it works.
3. Write down what you learned before moving on.

The goal is not ceremony. It is reducing the amount of context you need to hold in your head.
`,
  'articles/javascript/notes-on-readable-typescript.md': `# Notes on readable TypeScript

Types are most helpful when they explain the shape of a value at the point where it is used. Prefer names that describe intent, and keep transformations close to the boundary where data enters your application.

Code example:
type Article = {
  title: string;
  tags: string[];
};

const hasTag = (article: Article, tag: string) => article.tags.includes(tag);

Good types should make the common path obvious and the invalid path inconvenient.
`,
  'articles/tools/a-small-shell-toolbox.md': `# A small shell toolbox

The commands I use most often are the ones that help me understand a project quickly:

- pwd to confirm where I am.
- rg --files to see the shape of a codebase.
- git diff to review the exact change.

Simple tools become powerful when they are used consistently.
`,
};
