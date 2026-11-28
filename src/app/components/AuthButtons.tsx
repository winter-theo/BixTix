"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";

type Props = {
  children: React.ReactNode;
  className?: string;
};

// Les boutons Clerk exigent un seul enfant. Le <button> doit etre cree ici,
// cote client : passe depuis un composant serveur, React le transmet comme
// un element "lazy" et Clerk le refuse (erreur "multiple children").

export function SignInAction({ children, className }: Props) {
  return (
    <SignInButton>
      <button type="button" className={className}>
        {children}
      </button>
    </SignInButton>
  );
}

export function SignUpAction({ children, className }: Props) {
  return (
    <SignUpButton>
      <button type="button" className={className}>
        {children}
      </button>
    </SignUpButton>
  );
}
