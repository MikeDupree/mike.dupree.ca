import Image from 'next/image';
import Link from 'next/link';
import { Project } from '../../projects';
import styles from './ProjectCard.module.css';

type Props = { project: Project };

const ProjectCard = ({ project }: Props) => (
  <Link className={styles.card} href={`/projects/${project.slug}`}>
    <div className={styles.imageWrap}>
      <Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 700px) 100vw, 50vw" className={styles.image} />
    </div>
    <div className={styles.body}>
      <div>
        <p className={styles.kicker}>Project</p>
        <h2>{project.title}</h2>
        <p className={styles.description}>{project.description}</p>
      </div>
      <div className={styles.footer}>
        <div className={styles.stack}>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </div>
    </div>
  </Link>
);

export default ProjectCard;
