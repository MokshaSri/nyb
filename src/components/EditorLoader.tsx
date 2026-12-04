"use client";

import dynamic from "next/dynamic";

// The editor reads localStorage on mount, so skip server rendering for it.
const Editor = dynamic(() => import("@/components/Editor"), {
  ssr: false,
  loading: () => (
    <p className="m-auto font-serif text-2xl italic text-foreground/60">loading your card…</p>
  ),
});

export default function EditorLoader() {
  return <Editor />;
}
