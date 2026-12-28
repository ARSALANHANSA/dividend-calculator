import Link from "next/link";
import { Fragment } from "react";

/** Renders guide copy, turning [label](/path) into an internal link. */
export default function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\(\/[^)]*\))/g).map((part, i) => {
        const match = /^\[([^\]]+)\]\((\/[^)]*)\)$/.exec(part);
        return match ? (
          <Link key={i} href={match[2]}>
            {match[1]}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}
