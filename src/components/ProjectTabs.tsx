import Image from 'next/image';
import { useState } from 'react';
import { Project } from '../projects';
import styles from '../styles/ProjectDetail.module.css';

type Tab = 'overview' | 'screenshots' | 'video';

const getYoutubeEmbedUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v');
    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch { return null; }
};

export default function ProjectTabs({ project }: { project: Project }) {
  const [tab, setTab] = useState<Tab>('overview');
  const videoUrl = project.video ? getYoutubeEmbedUrl(project.video) : null;
  const tabs: Tab[] = videoUrl ? ['overview', 'screenshots', 'video'] : ['overview', 'screenshots'];

  return (
    <div className={styles.tabArea}>
      <div className={styles.tabs} role="tablist" aria-label="Project details">
        {tabs.map((item) => <button key={item} className={tab === item ? styles.activeTab : ''} role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}</button>)}
        <a className={styles.github} href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
      <div className={styles.panel} role="tabpanel">
        {tab === 'overview' && <div className={styles.copy}><h2>Overview</h2><p>{project.overview}</p><h2>What I learned</h2><p>{project.learned}</p></div>}
        {tab === 'screenshots' && <div className={styles.screenshots}>{project.screenshots.map((screenshot) => <Image key={screenshot} src={screenshot} alt={`${project.title} screenshot`} width={1200} height={700} />)}</div>}
        {tab === 'video' && videoUrl && <div className={styles.video}><iframe src={videoUrl} title={`${project.title} video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>}
      </div>
    </div>
  );
}
