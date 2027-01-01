import { OwlMark, Wordmark } from "./Logo";
import { ArrowUp } from "./Icons";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a href="#top" className="foot-brand" aria-label="Creative Owl, back to top"><OwlMark /><Wordmark tagline={false} /></a>
        <small>© {new Date().getFullYear()} Creative Owl · Digital Media. All rights reserved.</small>
        <a href="#top" className="toTop" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
