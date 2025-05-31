'use client';
import { Link } from "@heroui/react";

interface Props {
  href: string;
  children: React.ReactNode;
}

const NavLink = ({ href, children }: Props) => (
  <Link className="link-base rounded-lg px-4 py-2" href={href}>
    {children}
  </Link>
);

export default NavLink;
