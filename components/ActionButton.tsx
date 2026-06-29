"use client";

import type { ReactNode } from "react";

export function ActionButton({
  action,
  fields,
  children,
  className = "btn-primary",
  confirm: confirmMsg,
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
        if (confirmMsg && !window.confirm(confirmMsg)) e.preventDefault();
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
