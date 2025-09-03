export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">Hooked © 2025</p>
        <nav className="text-sm">
          <ul className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <li><a className="hover:text-foreground" href="#">LinkedIn</a></li>
            <li><a className="hover:text-foreground" href="#">Instagram</a></li>
            <li><a className="hover:text-foreground" href="#">Facebook</a></li>
            <li><a className="hover:text-foreground" href="#">Twitter</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
