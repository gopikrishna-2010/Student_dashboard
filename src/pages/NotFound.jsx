import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="not-found-page"><Link to="/" className="brand"><span className="brand-mark">S</span><span>student<span className="brand-light">desk</span></span></Link><div className="not-found-content"><span className="not-found-code">404</span><h1>Page not found</h1><p>Sorry, we couldn't find the page you're looking for. It may have been moved or the address may be incorrect.</p><Link to="/" className="button button-primary">← Back to home</Link></div></main>;
}