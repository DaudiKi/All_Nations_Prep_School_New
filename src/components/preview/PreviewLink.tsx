import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | { pathname?: string };
  children?: ReactNode;
  /* Swallowed: these only mean anything to the real router. */
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  shallow?: boolean;
};

/**
 * Stands in for `next/link` in the PREVIEW build.
 *
 * The static export has no server behind it, so the client router cannot
 * fetch a route's payload. Rendering a plain anchor makes every link an
 * ordinary browser navigation to the exported HTML file beside it, which is
 * what the post-export rewrite points the hrefs at. Everything else on the
 * page — the reveal animations, the tickers, the accordion, the menu — still
 * hydrates exactly as it does in the real build.
 */
export default function PreviewLink({
  href,
  children,
  prefetch: _prefetch,
  replace: _replace,
  scroll: _scroll,
  shallow: _shallow,
  ...rest
}: Props) {
  const to = typeof href === "string" ? href : (href?.pathname ?? "/");
  return (
    <a href={to} {...rest}>
      {children}
    </a>
  );
}
