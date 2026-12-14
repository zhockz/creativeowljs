import { Wordmark } from "./Logo";
import { ArrowUp } from "./Icons";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a href="#top"><Wordmark /></a>
        <small>© {new Date().getFullYear()} Creative Owl · Digital Media. All rights reserved.</small>
        <a href="#top" className="toTop" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
