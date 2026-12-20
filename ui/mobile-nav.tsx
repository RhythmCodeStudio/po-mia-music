"use client";
// import from react
import { useState } from "react";
// import from next
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
//import icons
import { FiMenu } from "react-icons/fi";
import { FiXCircle } from "react-icons/fi";
// import from headless ui
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
// import components
import NavListItem from "./nav-list-item";
import IconLinkGroup from "./icon-link-group";
import StarrySky from "./starry-sky";
// import Heading from "./heading";
import PushNotificationSubscriptionManager from "./push-notification-subscription-manager";
import MorePopover from "./more-popover";
// import contact link data
import { contactLinkData } from "@/lib/contact-link-data";
import { musicLinkData } from "@/lib/music-link-data";
import { paymentLinks } from "@/lib/po-data";

interface MobileMenuProps {
  isAuthenticated: boolean;
  navListItems: {
    label: string;
    href: string;
    htmlElement: string;
    category?: string;
    onClick?: () => void;
  }[];
}

export default function MobileNav({ navListItems, isAuthenticated }: MobileMenuProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // const { theme } = useTheme();
  // const themeObj = themes[theme];
  // const color = themeObj.color;
  // const logoInvert = themeObj.logoInvert;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Menu Button */}
      <button
        onClick={toggleMenu}
        className={`text-black`}
        value={isMenuOpen ? "Close menu" : "Open menu"}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}>
        <FiMenu size={28} />
      </button>

      {/* Dialog */}
      <Dialog
        open={isMenuOpen}
        as="div"
        className="relative z-50"
        onClose={toggleMenu}>
        {/* Overlay */}
        <div className="fixed inset-0 bg-black/50" aria-hidden="true"></div>

        {/* Dialog Content */}
        <div className="fixed inset-0 flex flex-col items-center justify-center">
          <DialogPanel className="h-screen w-screen relative border-2 border-black bg-black flex flex-col justify-center p-8">
            {/* Close Button */}
            <button
              onClick={toggleMenu}
              className={`absolute top-8 right-6 `}
              aria-label="Close menu">
              <FiXCircle size={28} />
            </button>
            {/* Dialog Title */}
            <DialogTitle
              as="h1"
              className={`sr-only flex items-center justify-center text-center`}>
              Po Mia
            </DialogTitle>
            {isHome ? (
              <div
                className="flex justify-center items-center mx-auto w-52 h-auto"
                onClick={toggleMenu}>
                <Image
                  src="/logos/pomia-horizontal-logo-colorful.png"
                  width={1400}
                  height={460}
                  alt="Po Mia Music Logo"
                  priority
                />
              </div>
            ) : (
              <Link href="/">
                <div
                  className="flex justify-center items-center mx-auto w-52 h-auto"
                  onClick={toggleMenu}>
                  <Image
                    src="/logos/pomia-horizontal-logo-colorful.png"
                    width={1400}
                    height={460}
                    alt="Po Mia Music Logo"
                    priority
                  />
                </div>
              </Link>
            )}

            {/* Navigation */}
            <nav className="w-full mt-6 z-50">
              <ul className={`w-full flex flex-col gap-6 font-semibold justify-center items-center`}>
                {navListItems
                  .filter((item) => item.label !== "admin" || isAuthenticated)
                  .map((item) => (
                    <NavListItem
                      key={item.label}
                      label={item.label}
                      href={item.href}
                      htmlElement={item.htmlElement}
                      onClick={item.onClick ? item.onClick : toggleMenu}
                    />
                  ))}
                <MorePopover anchor="top" onAnyAction={toggleMenu} isListItem isAuthenticated={isAuthenticated} />
              </ul>
            </nav>
            {/* <div className="flex justify-center items-center w-full p-6 mt-4">
              <PushNotificationSubscriptionManager renderedAs="button"/>
            </div> */}
            {/* <div className="flex justify-center w-full mt-10">
              <IconLinkGroup
                orientation="horizontal"
                linkData={paymentLinks}
                size={24}
              />
            </div> */}
            <div className="flex justify-center w-full mt-10">
              <IconLinkGroup
                orientation="horizontal"
                linkData={contactLinkData}
                size={32}
              />
            </div>
            {/* <div className="flex justify-center w-full mt-10">
              <IconLinkGroup
                orientation="horizontal"
                linkData={musicLinkData}
                size={24}
              />
            </div> */}
            <StarrySky />
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}