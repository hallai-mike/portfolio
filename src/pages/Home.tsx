import { useEffect } from "react";
import { Link } from "react-router-dom";
import { projects, certifications, personalInfo } from "../data/data";
import Exhibit from "../components/Exhibit";
export default function Home() {
  useEffect(() => {
    document.title = "Mike Hallai — Software developer";
  }, []);
  const featured = [
    "borrowed-cars",
    "group-goose",
    "cart-score",
    "comic-dreamer",
    "lucid-query",
    "cravey",
  ]
    .map((id) => projects.find((p) => p.id === id)!)
    .filter((p) => !p.stealth)
    .slice(0, 4);
  return (
    <>
      <section className="hero">
        <img className="landscape" alt="" src="/art/lakeside.webp" />
        <div className="page-width intro">
          <h1>
            Mike Hallai<span>.</span>
          </h1>
          <p>
            I’m a software developer building apps, games, and tools for
            everyday life.
          </p>
          <a className="solid-link" href="#work">
            Explore my work <span>↓</span>
          </a>
        </div>
      </section>
      <section className="page-width work" id="work">
        <div className="section-head">
          <h2>Selected work</h2>
          <Link className="text-link" to="/projects">
            All projects →
          </Link>
        </div>
        <div className="project-grid">
          {featured.map((p) => (
            <Exhibit key={p.id} project={p} />
          ))}
        </div>
      </section>
      <section className="page-width about" id="about">
        <img src="/hero-avatar.png" width="260" alt="Mike Hallai" />
        <div>
          <h2>About me</h2>
          <p>
            I build software outside my day job. Most of my projects start with
            a question I can’t quite leave alone. How much does it really cost
            to own a car? Can a group of friends agree on dinner?
          </p>
          <p>
            Sometimes I just want to see if I can build a whole town in a
            browser.
          </p>
          <a className="text-link" href={personalInfo.github}>
            GitHub ↗
          </a>{" "}
          <a className="text-link" href={personalInfo.linkedin}>
            LinkedIn ↗
          </a>
          <details>
            <summary>Credentials & certifications</summary>
            <ul>
              {certifications.map((c) => (
                <li key={c.id}>
                  {c.name}
                  <small>{c.issuer}</small>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}
