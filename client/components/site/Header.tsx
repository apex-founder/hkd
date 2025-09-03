import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background md:bg-background/70 md:backdrop-blur supports-[backdrop-filter]:bg-background md:supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#"
          className="font-extrabold text-lg tracking-tight text-foreground"
        >
          Hooked
        </a>

        <nav className="hidden md:block" />

        <div className="hidden md:block">
          <Button asChild size="sm" className="shadow-sm">
            <a href="https://api.whatsapp.com/send?phone=5548998421632&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20WhatsApp%20Marketing">
              Ver demonstração
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
