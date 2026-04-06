"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils/cn";

interface SearchBarProps {
  initialValue?: string;
  large?: boolean;
  className?: string;
}

export function SearchBar({ initialValue = "", large = false, className }: SearchBarProps) {
  const [username, setUsername] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = username.trim().replace(/^@/, "");
    if (!trimmed) return;

    setIsSubmitting(true);
    router.push(`/grove/${trimmed}`);
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex w-full flex-col gap-3 sm:flex-row", className)}>
      <label className="sr-only" htmlFor="github-username">
        GitHub username
      </label>
      <div className="glass-panel flex flex-1 items-center gap-3 rounded-full px-5 py-3">
        <span className="font-mono text-sm text-foreground/45">github.com/</span>
        <input
          id="github-username"
          className={cn(
            "w-full bg-transparent text-foreground outline-none placeholder:text-foreground/35",
            large ? "text-lg" : "text-base",
          )}
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="type any username"
          autoComplete="off"
          spellCheck={false}
        />
      </div>
      <button
        type="submit"
        className={cn(
          "rounded-full bg-foreground px-6 font-medium text-night transition hover:bg-forest-bright",
          large ? "h-14 text-base" : "h-12 text-sm",
        )}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Growing..." : "Grow the grove"}
      </button>
    </form>
  );
}
