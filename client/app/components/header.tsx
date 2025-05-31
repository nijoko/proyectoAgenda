'use client';
import Image from "next/image";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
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
import SocialButton from "./SocialButtons";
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
        <Link href="#Home">
          <NavbarBrand>
            <Image
              src="/herobg.png"
              alt="FUNDASAO"
              width={214}
              height={96}
              className="h-auto w-52 object-cover m-2"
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

      <NavbarContent justify="end">
        <div className="social-container">
          <NavbarItem>
            <SocialButton href="#" icon={FaFacebookF} />
          </NavbarItem>
          <NavbarItem>
            <SocialButton href="#" icon={FaInstagram} />
          </NavbarItem>
          <NavbarItem>
            <SocialButton href="#" icon={FaWhatsapp} />
          </NavbarItem>
        </div>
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
