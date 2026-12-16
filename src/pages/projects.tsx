import Head from "next/head";
import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../projects";
import styles from "../styles/Projects.module.css";

export default function Projects() {
  return (
    <main className={styles.page}>
      <Head>
        <title>Projects | Mike Dupree</title>
        <meta name="description" content="Selected projects by Mike Dupree." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <header className={styles.header}>
        <Link href="/" className={styles.back}>← Home</Link>
        <p>Selected work</p>
      </header>
      <section className={styles.intro}>
        <p className={styles.eyebrow}>A few things I have built</p>
        <h1>Projects</h1>
        <p>Experiments, tools, and games that helped me learn by making.</p>
      </section>
      <section className={styles.grid} aria-label="Projects">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </section>
    </main>
  );
}
