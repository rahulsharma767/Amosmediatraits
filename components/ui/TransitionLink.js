"use client";
import { forwardRef } from "react";
import Link from "next/link";
import { useSite } from "../layout/Providers";

/** next/link that plays the cinematic page transition before navigating. */
const TransitionLink = forwardRef(function TransitionLink({ href, onClick, children, ...rest }, ref) {
  const { go } = useSite();
  return (
    <Link
      ref={ref}
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (rest.target === "_blank") return;
        e.preventDefault();
        go(href);
      }}
    >
      {children}
    </Link>
  );
});
export default TransitionLink;
