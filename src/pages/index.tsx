import Head from "next/head";
import Link from "next/link";
import styles from "../styles/Home.module.css";

const navigation = [
  { label: "Articles", href: "/articles" },
  { label: "Projects", href: "/projects" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/MikeDupree" },
  { label: "GitLab", href: "https://gitlab.com/mikedupree" },
  { label: "Twitter", href: "https://twitter.com/_mdupree" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mike-dupree-02455899/" },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Mike Dupree | Software Engineer</title>
        <meta name="description" content="Mike Dupree is a software engineer and full-stack developer." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.home}>
        <div className={`${styles.rule} ${styles.ruleLeft}`} aria-hidden="true" />

        <section className={styles.hero} aria-labelledby="name">
          <p className={styles.eyebrow}>BC, Canada</p>
          <h1 id="name">Mike Dupree</h1>
          <h2>Software Engineer</h2>
        </section>

        <div className={`${styles.rule} ${styles.ruleRight}`} aria-hidden="true" />

        <section className={styles.details}>
          <p>Full Stack Developer | React | Node.js | TypeScript | Lua | Rust | PHP</p>
          <nav aria-label="Primary navigation">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <aside className={styles.socials} aria-label="Social links">
          {socialLinks.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </aside>

        <p className={styles.follow}>Find me online</p>
      </main>
    </>
  );
}
