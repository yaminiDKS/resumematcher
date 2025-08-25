import type { SVGProps } from "react";

export function BrandLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 7V4h16v3" />
      <path d="M9 20h6" />
      <path d="M12 20v-8.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5V20" />
      <path d="M12 11.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5Z" />
      <path d="M5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z" />
      <path d="M15 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z" />
    </svg>
  );
}
