// 404 for every URL (the site has one root layout per language, so there is no shared one).
export const metadata = { title: 'გვერდი ვერ მოიძებნა | ECLight' };

export default function GlobalNotFound() {
  return (
    <html lang="ka">
      <head><link rel="stylesheet" href="/site.css" /></head>
      <body>
        <section className="hero"><div className="in">
          <h1>გვერდი ვერ მოიძებნა</h1>
          <p className="mut">Page not found · Страница не найдена</p>
          <div className="cta"><a className="btn" href="/">მთავარი</a><a className="btn alt" href="/ai">AI დიაგნოსტიკა</a></div>
        </div></section>
      </body>
    </html>
  );
}
