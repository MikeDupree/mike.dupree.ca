export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  screenshots: string[];
  github: string;
  video?: string;
  overview: string;
  learned: string;
};

export const projects: Project[] = [
  {
    slug: 'cypress-staged', title: 'CypressStaged',
    description: 'Run Cypress tests only against files changed in a Git commit.',
    stack: ['TypeScript', 'Cypress', 'Git'], image: '/projects/cypress.png', screenshots: ['/projects/cypress.png'],
    github: 'https://github.com/MikeDupree/cypress-staged',
    overview: 'CypressStaged makes focused frontend testing easier by connecting Cypress with the files changed in a Git commit.',
    learned: 'This project was an exercise in working with developer tooling, Git metadata, and making an existing test runner fit naturally into a development workflow.',
  },
  {
    slug: 'rust-ls', title: 'Rust LS',
    description: 'A small, custom ls-style command written in Rust.',
    stack: ['Rust', 'CLI', 'Filesystem'], image: '/projects/rls.png', screenshots: ['/projects/rls.png'],
    github: 'https://github.com/MikeDupree/rls',
    overview: 'Rust LS is a command-line experiment that recreates a familiar filesystem workflow while exploring Rust fundamentals.',
    learned: 'Building a small command from scratch made argument parsing, filesystem traversal, output formatting, and error handling concrete.',
  },
  {
    slug: 'rust-cli-survivor', title: 'Rust CLI Survivor',
    description: 'A terminal survival game built as a Rust learning project.',
    stack: ['Rust', 'CLI', 'Game Design'], image: '/projects/rust-cli.png', screenshots: ['/projects/rust-cli.png'],
    github: 'https://github.com/MikeDupree/rust-dungeon-cli',
    overview: 'Rust CLI Survivor is a text-based game where the constraints of a terminal become part of the experience.',
    learned: 'The project focused on state management, command-line interaction, and keeping a game loop understandable as the number of possible actions grows.',
  },
  {
    slug: 'danger-pong', title: 'Danger Pong',
    description: 'A Pong game with a dangerous twist.',
    stack: ['JavaScript', 'Canvas', 'Game Design'], image: '/projects/pong.png', screenshots: ['/projects/pong.png'],
    github: 'https://github.com/MikeDupree/Pong',
    overview: 'Danger Pong takes the familiar rhythm of Pong and adds an unpredictable hazard to keep each round moving.',
    learned: 'This was a playful way to explore game state, timing, collision behavior, and how a small rule change can reshape a familiar interaction.',
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
