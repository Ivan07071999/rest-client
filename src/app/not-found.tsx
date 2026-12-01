import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrapper404">
      <h2 className="head404">404 - Page not found</h2>
      <p className="description404">
        Sorry, but the page you requested does not exist.
      </p>
      <Link className="link" href="/">
        Return to home
      </Link>
    </div>
  );
}
