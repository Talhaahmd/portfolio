import { Fragment } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "@/shared/MainMenu.css";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

type Item = { to: string; label: string };

// Resources dropdown, grouped by what the visitor wants to do.
const RESOURCE_GROUPS: { title: string; links: Item[] }[] = [
  {
    title: "Level Up",
    links: [
      { to: "/90-days-roadmap", label: "90 Days Roadmap" },
      { to: "/ai-engineer-roadmap", label: "AI Engineer Roadmap" },
    ],
  },
  {
    title: "Get Clients",
    links: [
      { to: "/lead-generation", label: "LinkedIn Lead Generation" },
      { to: "/email-marketing", label: "Email Marketing" },
      { to: "/get-clients-with-instagram", label: "Get Clients with Instagram" },
    ],
  },
  {
    title: "Build with Claude",
    links: [
      { to: "/claude-skills", label: "Claude Skills" },
      { to: "/resources", label: "Motion Graphics" },
      { to: "/ai-websites", label: "AI Websites" },
    ],
  },
];
const RESOURCE_LINKS: Item[] = RESOURCE_GROUPS.flatMap((g) => g.links);

const MENU_LINKS: Item[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

function LinkSwap({ label }: { label: string }) {
  return (
    <span className="at-link-swap">
      <span className="text-1">{label}</span>
      <span className="text-2">{label}</span>
    </span>
  );
}

function MenuLink({ to, label }: Item) {
  return (
    <NavLink to={to} className={({ isActive }) => (isActive ? "active" : undefined)}>
      <LinkSwap label={label} />
    </NavLink>
  );
}

export default function MainMenu() {
  const { pathname } = useLocation();
  const resourcesActive = RESOURCE_LINKS.some((l) => pathname === l.to);

  return (
    <MainMenuRootList>
      {MENU_LINKS.slice(0, 2).map((item) => (
        <li key={item.label}>
          <MenuLink to={item.to} label={item.label} />
        </li>
      ))}
      {/* Dropdown: opens on hover (desktop) and on tap via MenuClone (mobile offcanvas) */}
      <li className="has-dropdown">
        <a href="#" className={resourcesActive ? "active" : undefined} onClick={(e) => e.preventDefault()}>
          <LinkSwap label="Resources" />
        </a>
        <ul className="submenu at-submenu">
          {RESOURCE_GROUPS.map((group) => (
            <Fragment key={group.title}>
              <li className="submenu-group-label" aria-hidden="true">{group.title}</li>
              {group.links.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </Fragment>
          ))}
        </ul>
      </li>
      {MENU_LINKS.slice(2).map((item) => (
        <li key={item.label}>
          <MenuLink to={item.to} label={item.label} />
        </li>
      ))}
    </MainMenuRootList>
  );
}
