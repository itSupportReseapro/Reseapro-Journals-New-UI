"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "./Button";
import searchIcon from "../../public/header/search.svg";

const defaultItems = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    menu: [
      { label: "For Authors", href: "/services#authors" },
      { label: "For Editors", href: "/services#editors" },
      { label: "For Reviewers", href: "/services#reviewers" },
    ],
  },
  {
    label: "Journals",
    href: "/journals",
    menu: [
      { label: "Browse Journals", href: "/journals" },
      { label: "Find a Journal", href: "/search" },
    ],
  },
  { label: "Blogs", href: "/blog" },
];

function BrandLogo({ mobile = false, href = "/" }) {
  const asset = (name) => `/header/${mobile ? `mobile-${name}` : name}`;
  return (
    <a className={mobile ? "navbar-mobileBrand" : "navbar-brand"} href={href} aria-label="Reseapro Journals home">
      <Image className={"navbar-logoTop"} src={asset("logo-word-top.svg")} width={mobile ? 101 : 123} height={mobile ? 14 : 16} alt="" priority />
      <Image className={"navbar-logoBottom"} src={asset("logo-word-bottom.svg")} width={mobile ? 138 : 167} height={mobile ? 18 : 22} alt="" priority />
      <Image className={"navbar-logoMark"} src={asset("logo-mark.svg")} width={mobile ? 22 : 27} height={mobile ? 32 : 39} alt="" priority />
    </a>
  );
}

function ArrowIcon({ mobile = false }) {
  return <Image src={mobile ? "/header/mobile-arrow.svg" : "/header/arrow-up-right.svg"} width={20} height={20} alt="" />;
}

function SearchIcon() {
  const mask = `url("${searchIcon.src}") center / contain no-repeat`;
  return (
    <span
      className="search-icon navbar-searchIcon"
      style={{ WebkitMask: mask, mask }}
      aria-hidden="true"
    />
  );
}

function AccountActions({ mobile = false, loginHref, submitHref, labels }) {
  return (
    <div className={mobile ? "navbar-mobileActions" : "navbar-actions"}>
      <Button
        variant="outline"
        size="md"
        className={mobile ? "navbar-mobileLogin" : "navbar-login"}
        href={loginHref}
        startIcon={<Image src={mobile ? "/header/mobile-user.svg" : "/header/login-user.svg"} width={20} height={20} alt="" />}
      >
        {labels.login}
      </Button>
      <Button
        variant="primary"
        size="manuscript"
        className={mobile ? "navbar-mobileSubmit" : "navbar-submit"}
        href={submitHref}
        arrowAnimation
        endIcon={<ArrowIcon mobile={mobile} />}
      >
        {labels.submit}
      </Button>
    </div>
  );
}

function NavItems({ items, mobile, openMenu, setOpenMenu, activeHref }) {
  return items.map((item) => {
    const hasMenu = Array.isArray(item.menu) && item.menu.length > 0;
    const isOpen = openMenu === item.label;
    const isActive = activeHref === item.href;
    const menuId = `header-menu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    return (
      <div className={`${"navbar-navItem"} ${mobile ? "navbar-mobileNavItem" : ""}`} key={item.label}>
        <Button
          variant="text"
          size="sm"
          className={`${"navbar-navLink"} ${isOpen || isActive ? "navbar-navLinkActive" : ""}`}
          aria-current={isActive ? "page" : undefined}
          href={hasMenu ? undefined : item.href}
          aria-expanded={hasMenu ? isOpen : undefined}
          aria-controls={hasMenu ? menuId : undefined}
          onClick={hasMenu ? () => setOpenMenu(isOpen ? null : item.label) : undefined}
          arrowAnimation={false}
          endIcon={item.menu ? <Image className={`${"navbar-chevron"} ${isOpen ? "navbar-chevronOpen" : ""}`} src={mobile ? "/header/mobile-chevron.svg" : "/header/chevron-down.svg"} width={mobile ? 20 : 14} height={mobile ? 20 : 14} alt="" /> : undefined}
        >
          {item.label}
        </Button>
        {hasMenu && (
          <div
            className={`${"navbar-dropdown"} ${isOpen ? "navbar-dropdownOpen" : ""} ${mobile ? "navbar-mobileDropdown" : ""}`}
            id={menuId}
            aria-hidden={!isOpen}
            inert={!isOpen}
          >
            {item.menu.map((entry) => (
              <Button key={entry.label} variant="text" size="sm" className={"navbar-dropdownLink"} href={entry.href}>
                {entry.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    );
  });
}

/** Responsive navbar. Supply menu entries when dropdown links are needed. */
export function Header({
  variant = "Default",
  items = defaultItems,
  loginHref = "/login",
  submitHref = "/submit-manuscript",
  searchHref = "/search",
  searchQuery = "",
  activeHref,
  logoHref = "/",
  labels = { login: "Login / Register", submit: "Submit Manuscript" },
  className = "",
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const isSearchVariant = ["Variant2", "variant2", "search"].includes(variant);
  const [searchOpen, setSearchOpen] = useState(isSearchVariant);
  const headerRef = useRef(null);

  const openSearch = () => {
    setOpenMenu(null);
    setSearchOpen(true);
  };
  const closeSearch = () => setSearchOpen(false);

  useEffect(() => {
    if (!openMenu && !mobileOpen && !searchOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen, openMenu, searchOpen]);

  return (
    <header ref={headerRef} className={`${"navbar-header"} ${className}`.trim()}>
      <div className={"navbar-masthead"}>
        <div className={"navbar-brandGroup"}>
          <BrandLogo href={logoHref} />
        </div>
        <nav className={"navbar-desktopNav"} aria-label="Main navigation">
          <div className={"navbar-navLinks"}>
            <NavItems items={items} mobile={false} openMenu={openMenu} setOpenMenu={setOpenMenu} activeHref={activeHref} />
          </div>
          <span className={"navbar-searchDivider"} aria-hidden="true" />
          <Button variant="text" size="sm" className={"navbar-searchLink"} aria-expanded={searchOpen} aria-controls="navbar-search-panel" onClick={openSearch} endIcon={<SearchIcon />}>
            Search
          </Button>
        </nav>
        <AccountActions loginHref={loginHref} submitHref={submitHref} labels={labels} />
        <div className={"navbar-mobileTop"}>
          <BrandLogo mobile href={logoHref} />
          <div className={"navbar-mobileTopActions"}>
            {searchOpen ? (
              <Button
                variant="ghost"
                size="md"
                iconOnly
                className={"navbar-mobileCloseSearch"}
                aria-label="Close search"
                onClick={closeSearch}
                icon={<Image src="/header/search-close.svg" width={20} height={20} alt="" />}
              />
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="md"
                  iconOnly
                  className={"navbar-mobileSearchToggle"}
                  aria-label="Open search"
                  aria-expanded={searchOpen}
                  aria-controls="navbar-search-panel"
                  onClick={openSearch}
                  icon={<SearchIcon />}
                />
                <Button
                  variant="ghost"
                  size="md"
                  iconOnly
                  className={"navbar-menuToggle"}
                  aria-label="Navigation menu"
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((open) => !open)}
                  icon={<Image src="/header/sidemenu.svg" width={29} height={15} alt="" />}
                />
              </>
            )}
          </div>
        </div>
      </div>

      <div className={`${"navbar-navStage"} ${searchOpen ? "navbar-navStageSearchOpen" : ""} ${isSearchVariant ? "navbar-navStageVariant" : ""}`}>
        <section id="navbar-search-panel" className={"navbar-searchPanel"} aria-label="Journal search" aria-hidden={!searchOpen} inert={!searchOpen}>
          <form className={"navbar-searchControls"} action={searchHref} method="get" role="search">
            <div className={"navbar-searchField"}>
              <input key={searchQuery} name="q" defaultValue={searchQuery} placeholder="Search here..." aria-label="Search journals" />
            </div>
            <Button type="submit" variant="primary" size="md" iconOnly icon={<Image src="/header/variant2-search.svg" width={20} height={20} alt="" />} aria-label="Search" />
            <Button type="submit" name="mode" value="advanced" variant="outline" size="sm" className={"navbar-advanceSearch"} startIcon={<Image src="/header/variant2-advance-search.svg" width={20} height={20} alt="" />}>
              Advance Search
            </Button>
          </form>
          <Button variant="ghost" size="md" iconOnly className={"navbar-closeSearch"} aria-label="Close search" onClick={closeSearch} icon={<Image src="/header/search-close.svg" width={16} height={16} alt="" />} />
        </section>
      </div>

      {mobileOpen && (
        <div className={"navbar-mobileMenu"}>
          <div className={"navbar-mobileMenuHeading"}>
            <h2>Menu</h2>
            <Button variant="ghost" size="sm" iconOnly icon={<Image src="/header/mobile-close.svg" width={24} height={24} alt="" />} className={"navbar-closeMenu"} aria-label="Close navigation menu" onClick={() => setMobileOpen(false)} />
          </div>
          <p className={"navbar-mobilePromise"}>Knowledge, without boundaries.</p>
          <nav className={"navbar-mobileNav"} aria-label="Mobile navigation">
            <NavItems items={items} mobile openMenu={openMenu} setOpenMenu={setOpenMenu} activeHref={activeHref} />
            <Button variant="text" size="sm" className={"navbar-mobileSearchLink"} aria-expanded={searchOpen} aria-controls="navbar-search-panel" onClick={() => { openSearch(); setMobileOpen(false); }} arrowAnimation={false} endIcon={<SearchIcon />}>
              Search
            </Button>
          </nav>
          <AccountActions mobile loginHref={loginHref} submitHref={submitHref} labels={labels} />
        </div>
      )}
    </header>
  );
}

export { Header as EditorialHeader };
export function ReseaproJournalsEditorialHeaderVariant2(props) {
  return <Header {...props} variant="Variant2" />;
}
export default Header;
