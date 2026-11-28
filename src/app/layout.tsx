import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { CartBadge } from "@/app/components/CartBadge";
import { NavLink } from "@/app/components/NavLink";
import { TicketMark } from "@/app/components/TicketMark";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "BixTix",
    template: "%s | BixTix",
  },
  description: "Logiciel de gestion des demandes de support pour les équipes TI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#1c2230",
          fontFamily: "var(--font-plex-sans), system-ui, sans-serif",
          borderRadius: "6px",
        },
      }}
    >
      <html
        lang="fr-CA"
        className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
      >
        <body className="flex min-h-full flex-col font-sans text-ink">
          <header className="border-b border-line">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-10 gap-y-2 px-5 py-3 sm:h-16 sm:flex-nowrap sm:px-8 sm:py-0">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-tight"
              >
                <TicketMark />
                BixTix
              </Link>

              <nav
                aria-label="Navigation principale"
                className="order-last flex w-full items-center gap-6 text-sm sm:order-none sm:w-auto"
              >
                <NavLink href="/">Tarifs</NavLink>
                <NavLink href="/produits">Produits</NavLink>
                <Show when="signed-in">
                  <CartBadge />
                </Show>
              </nav>

              <div className="ml-auto flex items-center gap-2">
                <Show when="signed-out">
                  <SignInButton>
                    <button type="button" className="btn btn-sm px-2 text-muted hover:text-ink">
                      Se connecter
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button type="button" className="btn btn-primary btn-sm">
                      Créer un compte
                    </button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <UserButton />
                </Show>
              </div>
            </div>
          </header>

          <main className="flex-1">
            <div className="mx-auto max-w-5xl px-5 sm:px-8">{children}</div>
          </main>

          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-6 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
              <p>© {new Date().getFullYear()} BixTix</p>
              <p>Paiements traités par Stripe</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
