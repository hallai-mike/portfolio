import { Link } from "react-router-dom";
import { Project } from "../types";
import Goose from "./Goose";

export function category(p: Project) {
  switch (p.id) {
    case "group-goose":
      return "Product concept";
    case "borrowed-cars":
      return "Browser game";
    case "lucid-query":
      return "AI · Document search";
    case "agentic-sf-config":
      return "Developer tools";
    case "vida":
      return "Mobile app";
    default:
      return p.appStoreUrl ? "iOS app" : "Web app";
  }
}
export function Cover({ project: p }: { project: Project }) {
  const image = ["cravey", "fitrac", "lucid-query"].includes(p.id) ? 1 : 0;
  return (
    <div className={"cover " + p.id} aria-hidden="true">
      {p.id === "group-goose" ? (
        <>
          <strong>
            Group
            <br />
            Goose
          </strong>
          <Goose mood="Helpful" />
        </>
      ) : p.id === "borrowed-cars" ? (
        <>
          <img src="/art/borrowed-cars.svg" alt="" />
          <strong>
            Borrowed
            <br />
            Cars
          </strong>
        </>
      ) : p.id === "cart-score" ? (
        <>
          <img src="/art/grading.webp" alt="" />
          <img className="phone" src={p.images[0]} alt="" />
        </>
      ) : p.id === "comic-dreamer" ? (
        <>
          {["modern-american", "retro-scifi-pulp", "storybook-fantasy"].map(
            (name) => (
              <img key={name} src={"/art/" + name + ".webp"} alt="" />
            ),
          )}
        </>
      ) : (
        <img loading="lazy" src={p.images[image]} alt="" />
      )}
    </div>
  );
}
export default function Exhibit({ project: p }: { project: Project }) {
  return (
    <article>
      <Link className="tile" to={"/projects/" + p.id}>
        <Cover project={p} />
        <div className="tile-title">
          <h2>{p.title}</h2>
          <span aria-hidden>↗</span>
        </div>
        <p>{category(p)}</p>
      </Link>
    </article>
  );
}
