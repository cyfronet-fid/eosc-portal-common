import { h } from "preact";

export default function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="external-link-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M15 3h6v6m0-6L10 14" />
    </svg>
  );
}
