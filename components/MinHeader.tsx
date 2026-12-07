import Link from "next/link";
import { LockIcon } from "./Icons";

export default function MinHeader() {
  return (
    <header className="hdr hdr-min">
      <div className="wrap">
        <Link className="logo" href="/">COZY STUFF</Link>
        <span className="secure"><LockIcon />Checkout aman</span>
      </div>
    </header>
  );
}
