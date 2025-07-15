'use client';
import Image from "next/image";
import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
} from "@heroui/react";

import NavLink from "./NavLink";
import { NAV_LINKS } from "../constants/navigationLinks";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Navbar
      onMenuOpenChange={setIsMenuOpen}
      className="powerblue-dark text-white shadow-md"
    >
      <NavbarContent justify="start">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
        />
        <Link href="/">
          <NavbarBrand>
            <Image
              src="/logo.jpg"
              alt="LEM logo"
              width={214}
              height={96}
              className="w-22 object-cover m-2 icon-logo"
            />
          </NavbarBrand>
        </Link>
      </NavbarContent>

      <NavbarContent className="hidden gap-4 md:flex" justify="center">
        {NAV_LINKS.map(({ title, href }) => (
          <NavbarItem key={href}>
            <NavLink href={href}>{title}</NavLink>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent className="gap-4 md:flex mr-2" justify="end">
        <NavbarItem>
          <NavLink href="/auth/signin">
            Acceso
          </NavLink>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="pt-4">
        {NAV_LINKS.map(({ title, href }) => (
          <NavbarMenuItem key={href}>
            <Link className="w-full link-base" href={href} size="lg">
              {title}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default Header;
