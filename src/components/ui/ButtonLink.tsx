"use client";

import { Button, type ButtonProps } from "@mui/material";
import { Link } from "@/i18n/navigation";

/**
 * An MUI Button that navigates with the locale-aware Link. Server Components
 * can't pass `component={Link}` across the client boundary (it's a function),
 * so they render this wrapper with a plain `href` instead.
 */
export default function ButtonLink({
  href,
  ...props
}: Omit<ButtonProps<typeof Link>, "component" | "href"> & { href: string }) {
  return <Button component={Link} href={href} {...props} />;
}
