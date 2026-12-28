import { Fragment, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { LuChevronLeft, LuChevronRight, LuSearch } from "react-icons/lu";
import { breakUrlIntoPaths } from "@/utils/breakURLintoPaths";
import { capitalizeFirstLetters } from "@/utils/capitalizeFirstLetters";
import { componentsNav, gettingStartedNav } from "@/data/navigation";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors ${
    isActive
      ? "bg-zinc-100 font-medium text-zinc-950 dark:bg-zinc-800/80 dark:text-zinc-50"
      : "text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
  }`;

const ComponentsSidebar = () => {
  const [filter, setFilter] = useState("");

  const filteredComponents = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return componentsNav;
    return componentsNav.filter((item) =>
      item.label.toLowerCase().includes(q),
    );
  }, [filter]);

  return (
    <aside className="scroller sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-zinc-200/80 bg-white px-4 py-6 lg:block dark:border-zinc-800/80 dark:bg-zinc-950">
      {/* Getting Started */}
      <div className="mb-6">
        <h3 className="mb-2 px-2.5 text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
          Getting Started
        </h3>
        <ul className="space-y-0.5">
          {gettingStartedNav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={navLinkClass}>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Components */}
      <div>
        <div className="mb-2 flex items-center justify-between px-2.5">
          <h3 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
            Components
          </h3>
          <span className="font-mono text-[11px] text-zinc-400">
            {componentsNav.length}
          </span>
        </div>

        {/* Inline quick filter */}
        <div className="relative mb-3 px-0.5">
          <LuSearch className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter..."
            className="h-8 w-full rounded-md border border-zinc-200 bg-zinc-50 pr-2.5 pl-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600"
          />
        </div>

        <ul className="space-y-0.5 pb-8">
          {filteredComponents.length === 0 ? (
            <li className="px-2.5 py-2 text-xs text-zinc-400">
              No matching components.
            </li>
          ) : (
            filteredComponents.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navLinkClass}>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="bg-cta/10 text-cta dark:bg-darkmodeCTA/15 dark:text-darkmodeCTA rounded-full px-1.5 py-0.5 text-[10px] font-medium">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              </li>
            ))
          )}
        </ul>
      </div>
    </aside>
  );
};

const Components = () => {
  const location = useLocation();
  const crumbs = breakUrlIntoPaths(location.pathname);
  const allComponentDocs = [...gettingStartedNav, ...componentsNav];
  const currentIndex = allComponentDocs.findIndex(
    (item) => item.to === location.pathname,
  );
  const prevItem = currentIndex > 0 ? allComponentDocs[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < allComponentDocs.length - 1
      ? allComponentDocs[currentIndex + 1]
      : null;

  return (
    <div className="mx-auto flex max-w-[1440px]">
      <ComponentsSidebar />

      <div className="min-w-0 flex-1 bg-white dark:bg-zinc-950">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 border-b border-zinc-100 px-5 py-3 text-xs text-zinc-500 sm:px-8 dark:border-zinc-800/60 dark:text-zinc-400"
        >
          <Link
            to="/"
            className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
          >
            Home
          </Link>
          {crumbs.map((item, idx) => {
            const label = capitalizeFirstLetters(
              item.split("/").pop()?.replaceAll("-", " ") as string,
            );
            const isLast = idx === crumbs.length - 1;
            return (
              <Fragment key={item}>
                <LuChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                {isLast ? (
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {label}
                  </span>
                ) : (
                  <Link
                    to={item}
                    className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    {label}
                  </Link>
                )}
              </Fragment>
            );
          })}
        </nav>

        {/* Page Content */}
        <div className="docs-content mx-auto max-w-4xl">
          <Outlet />
        </div>

        {/* Prev / Next Navigation */}
        {(prevItem || nextItem) && (
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 border-t border-zinc-200 px-8 py-6 dark:border-zinc-800">
            {prevItem ? (
              <Link
                to={prevItem.to}
                className="group flex items-center gap-2 rounded-md border border-zinc-200 px-3.5 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <LuChevronLeft className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-x-0.5" />
                <span>{prevItem.label}</span>
              </Link>
            ) : (
              <span />
            )}
            {nextItem ? (
              <Link
                to={nextItem.to}
                className="group flex items-center gap-2 rounded-md border border-zinc-200 px-3.5 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <span>{nextItem.label}</span>
                <LuChevronRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Components;
