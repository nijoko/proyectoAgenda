'use client';
import { Button, Link } from "@heroui/react";
import { IconType } from "react-icons";

interface Props {
  href: string;
  icon: IconType;
}

const SocialButton = ({ href, icon: Icon }: Props) => (
  <Button
    as={Link}
    href={href}
    target="_blank"
    variant="flat"
    color="primary"
    isIconOnly
    startContent={<Icon size={40} className="icon-btn" />}
  />
);

export default SocialButton;
