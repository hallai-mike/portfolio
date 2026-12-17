import React from "react";
import { Link, useLocation } from "react-router-dom";
import { personalInfo } from "../data/data";
export default function Footer() {
  const { pathname } = useLocation();
  const showContactCallout = pathname !== "/contact";

  return (
    <footer
      className={`site-footer page-width${showContactCallout ? "" : " site-footer--compact"}`}
    >
      {showContactCallout && (
        <>
          <Link className="footer-cta" to="/contact">
            Get in touch<span>↗</span>
          </Link>
        </>
      )}
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Mike Hallai</span>
        <div>
          <a href={personalInfo.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
