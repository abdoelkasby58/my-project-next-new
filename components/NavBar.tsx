import Link from "next/link";

function Navbar() {
  return (
    <header className="flex items-center justify-center">
      <div className="flex w-[95%] justify-between p-5  text-xl bg-cyan-950 text-amber-50 border-b-2">
        <div>
          <Link href="/">Logo</Link>
        </div>
        <ul className="flex gap-5">
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
        <div>
          <Link href="/login">Log In</Link>
        </div>
      </div>
    </header>
  );
}
export default Navbar;
