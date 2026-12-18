import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return <main className="he-not-found"><Link to="/" className="not-found-brand"><span>h</span> home<span>ease</span></Link><div className="not-found-art">404</div><p className="not-found-kicker">THIS PAGE TOOK A WRONG TURN</p><h1>Let’s get you<br />back <em>home.</em></h1><p className="not-found-copy">The page you’re looking for isn’t here. Your next step is just one click away.</p><Link to="/" className="not-found-button">Back to HomeEase ↗</Link></main>;
}
