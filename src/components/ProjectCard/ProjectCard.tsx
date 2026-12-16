import Image from 'next/image';
import styles from './ProjectCard.module.css';

type Project = { title: string; description: string; image: string; git: string; };
type Props = { project: Project };

const ProjectCard = ({ project }: Props) => (
  <article className={styles.card}>
    <Image className={styles.image} src={project.image} width={600} height={340} alt={project.title} />
    <div className={styles.content}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      {project.git && <a href={project.git} target="_blank" rel="noreferrer">Git Repo ↗</a>}
    </div>
  </article>
);

export default ProjectCard;
