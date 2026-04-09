export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80">
              <span className="font-serif text-sm font-bold text-primary-foreground">N</span>
            </div>
            <span className="font-serif text-base font-semibold text-foreground">Noir Events</span>
          </div>

          {/* Tagline */}
          <p className="max-w-sm text-sm text-muted-foreground/60">
            Creamos experiencias que trascienden lo ordinario.
            Cada evento es una historia por vivir.
          </p>

          {/* Separator */}
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          <p className="text-[11px] text-muted-foreground/40">
            &copy; {new Date().getFullYear()} Noir Events. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
