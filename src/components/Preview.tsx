import { useState } from "react";
import GooseDemo from "./GooseDemo";
import { Project } from "../types";

const demos = {
  "cart-score": {
    title: "One receipt, three views",
    options: ["Food scores", "Spending", "History"],
    captions: [
      "Scan a receipt to see how the whole cart scores. Review individual foods, correct a misread item or look for a suggested swap.",
      "Follow the money from the receipt total down to each category.",
      "Look back through past trips to see how your shopping habits change over time.",
    ],
  },
  "comic-dreamer": {
    title: "Seven ways to draw a dream",
    options: [
      "Retro sci-fi pulp",
      "Storybook fantasy",
      "Modern American",
      "Manga anime",
      "Dark graphic novel",
      "Vintage golden age",
      "Dreamlike watercolor comic",
    ],
    captions: [
      "Pick a style to sample the artwork. In the app, you can remix a dream and save different versions in your library.",
    ],
  },
};
export default function Preview({ project: p }: { project: Project }) {
  const [index, select] = useState(0);
  if (p.id === "group-goose") return <GooseDemo />;
  const demo = demos[p.id as keyof typeof demos];
  if (!demo) return null;
  const option = demo.options[index];
  return (
    <section className={"demo demo-" + p.id}>
      <div>
        <h2>{demo.title}</h2>
        <div className="options">
          {demo.options.map((label, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{demo.captions[index] || demo.captions[0]}</p>
      </div>
      <div className="sample">
        {p.id === "cart-score" ? (
          <img className="phone" src={p.images[index]} alt={option} />
        ) : (
          <img
            src={"/art/" + option.toLowerCase().replace(/ /g, "-") + ".webp"}
            alt={option + " comic"}
          />
        )}
      </div>
    </section>
  );
}
