"use client";

import type { ReactNode } from "react";

// A tiny form that submits a server action with some hidden fields.
// Optionally asks for confirmation first (for money / destructive actions).
export function ActionButton({
  action,
  fields,
  children,
  className = "btn-primary",
  confirm,
}: {
  action: (formData: FormData) => void | Promise<void>;
  fields: Record<string, string>;
  children: ReactNode;
  className?: string;
  confirm?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {Object.entries(fields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button className={className} type="submit">
        {children}
      </button>
    </form>
  );
}
