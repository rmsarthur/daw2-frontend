export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70">
      <div className="container-page flex flex-col gap-2 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Match Adoção</p>
        <p>Conectando animais a lares cheios de carinho.</p>
      </div>
    </footer>
  );
}
