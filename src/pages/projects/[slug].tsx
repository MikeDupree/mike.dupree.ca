import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import ProjectTabs from '../../components/ProjectTabs';
import { getProject, Project, projects } from '../../projects';
import styles from '../../styles/ProjectDetail.module.css';

type Props = { project: Project };

export default function ProjectPage({ project }: Props) {
  return (
    <main className={styles.page}>
      <Head><title>{project.title} | Mike Dupree</title><meta name="description" content={project.description} /></Head>
      <header className={styles.header}><Link href="/projects" className={styles.back}>← All projects</Link></header>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Project case study</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className={styles.stack}>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </section>
      <ProjectTabs project={project} />
    </main>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({ paths: projects.map((project) => ({ params: { slug: project.slug } })), fallback: false });

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const project = getProject(String(params?.slug));
  if (!project) return { notFound: true };
  return { props: { project } };
};
