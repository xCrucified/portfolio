"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import DraggableDiv from "./dragElement";
import Icon from "./icon";
import Window from "./window";
import AboutMeModalWindow from "./sections/AboutMeModal";

const loaders = {
  Projects: () => import("./sections/ProjectsModal"),
  Services: () => import("./sections/ServicesModal"),
  Skills: () => import("./sections/SkillsModal"),
  Experience: () => import("./sections/ExperienceModal"),
  Contact: () => import("./sections/ContactModal"),
  Resume: () => import("./sections/ResumeModal"),
};

type TabKey = keyof typeof loaders;
type TabData = { id: TabKey; isLeft: boolean; order: number; closing: boolean };

const tabs = {
  Projects: dynamic(loaders.Projects),
  Services: dynamic(loaders.Services),
  Skills: dynamic(loaders.Skills),
  Experience: dynamic(loaders.Experience),
  Contact: dynamic(loaders.Contact),
  Resume: dynamic(loaders.Resume),
};

const panels: { id: TabKey; icon: string; isLeft: boolean }[] = [
  { id: "Projects", icon: "projects.svg", isLeft: true },
  { id: "Services", icon: "services.svg", isLeft: true },
  { id: "Skills", icon: "skills.svg", isLeft: true },
  { id: "Experience", icon: "experience.svg", isLeft: false },
  { id: "Contact", icon: "contact.svg", isLeft: false },
  { id: "Resume", icon: "resume.svg", isLeft: false },
];

const menuItems = [
  { label: "GitHub", link: "https://github.com/xCrucified", icon: "github.svg" },
  { label: "Instagram", link: "https://www.instagram.com/xsyhe_/", icon: "instagram.svg" },
  { label: "Telegram", link: "https://web.telegram.org/k/#@x1Crucified", icon: "telegram.svg" },
  { label: "LinkedIn", link: "https://www.linkedin.com/in/mxxknk/", icon: "linkedin.svg" },
];

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export const Main: React.FC = () => {
  // Last item is the window on top.
  const [openTabs, setOpenTabs] = useState<TabData[]>([]);
  const [dockOpen, setDockOpen] = useState(true);

  const closeTab = useCallback((id: TabKey) => {
    setOpenTabs((prev) => prev.map((t) => (t.id === id ? { ...t, closing: true } : t)));
  }, []);

  const removeTab = useCallback((id: TabKey) => {
    setOpenTabs((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const focusTab = useCallback((id: TabKey) => {
    setOpenTabs((prev) => {
      if (prev.at(-1)?.id === id) return prev;
      const target = prev.find((t) => t.id === id);
      return target ? [...prev.filter((t) => t.id !== id), target] : prev;
    });
  }, []);

  const toggleTab = (id: TabKey, isLeft: boolean) => {
    const desktop = window.matchMedia("(min-width: 64rem)").matches;
    setOpenTabs((prev) => {
      const current = prev.find((t) => t.id === id);
      if (current && !current.closing) {
        return prev.map((t) => (t.id === id ? { ...t, closing: true } : t));
      }
      const others = prev.filter((t) => t.id !== id);
      const sameSide = others.filter((t) => t.isLeft === isLeft && !t.closing);
      let order = 0;
      while (sameSide.some((t) => t.order === order)) order++;
      return [...(desktop ? others : []), { id, isLeft, order, closing: false }];
    });
  };

  // Escape closes the top window only.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenTabs((prev) => {
        const top = prev.findLast((t) => !t.closing);
        return top ? prev.map((t) => (t === top ? { ...t, closing: true } : t)) : prev;
      });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fetch the window code once the page is idle, so the first click opens instantly.
  useEffect(() => {
    const load = () => Object.values(loaders).forEach((l) => void l().catch(() => {}));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(load, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(load, 2000);
    return () => clearTimeout(id);
  }, []);

  const renderPanelButton = (item: (typeof panels)[number], index: number) => {
    const isActive = openTabs.some((t) => t.id === item.id && !t.closing);
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => toggleTab(item.id, item.isLeft)}
        aria-expanded={isActive}
        style={delay(150 + index * 60)}
        className="panel-button enter-up flex min-w-0 cursor-pointer flex-col items-center gap-1.5 md:gap-2"
      >
        <span
          className={cn(
            "section flex h-11 w-11 items-center justify-center md:h-13 md:w-14 2xl:h-16 2xl:w-17 short:h-10 short:w-11",
            isActive && "is-active",
          )}
        >
          <Icon file={item.icon} className="h-6 w-6 md:h-8 md:w-8" />
        </span>
        <Label className="cursor-pointer text-[10px] font-light opacity-85 min-[400px]:text-xs md:text-base lg:text-lg short:text-xs">
          {item.id}
        </Label>
      </button>
    );
  };

  return (
    <>
      <main className="relative mx-auto flex min-h-0 w-full max-w-[120rem] flex-1 flex-col gap-3 px-3 pt-3 md:flex-row md:justify-between md:gap-6 md:px-6 md:pt-7 lg:px-[4vw] short:pt-2">
        {/* Phone: one row above the card. Tablet and up: a column on each side. */}
        <nav aria-label="Sections" className="grid shrink-0 grid-cols-6 md:contents">
          <div className="contents md:flex md:w-24 md:shrink-0 md:flex-col md:gap-6 short:gap-2">
            {panels.slice(0, 3).map(renderPanelButton)}
          </div>
          <div className="contents md:order-3 md:flex md:w-24 md:shrink-0 md:flex-col md:gap-6 short:gap-2">
            {panels.slice(3).map((item, i) => renderPanelButton(item, i + 3))}
          </div>
        </nav>

        <div className="flex min-h-0 min-w-0 flex-1 justify-center md:order-2">
          <DraggableDiv className="flex h-full w-full max-w-2xl md:h-auto md:max-h-full md:self-start 2xl:max-w-3xl">
            <AboutMeModalWindow className="enter-scale" />
          </DraggableDiv>
        </div>

        {/* Windows */}
        <div className="lg:pointer-events-none lg:absolute lg:inset-x-[calc(4vw+7rem)] lg:bottom-0 lg:top-7 lg:z-10">
          {/* Fixed DOM order: moving a node on focus would replay its opening animation */}
          {panels.map(({ id }) => {
            const tab = openTabs.find((t) => t.id === id);
            if (!tab) return null;
            const Component = tabs[id];
            return (
              <Window
                key={tab.id}
                title={tab.id}
                isLeft={tab.isLeft}
                order={tab.order}
                zIndex={openTabs.indexOf(tab)}
                closing={tab.closing}
                onClose={() => closeTab(tab.id)}
                onClosed={() => removeTab(tab.id)}
                onFocus={() => focusTab(tab.id)}
              >
                <Component onClose={() => closeTab(tab.id)} />
              </Window>
            );
          })}
        </div>
      </main>

      {/* Dock */}
      <div className="enter-up relative flex shrink-0 flex-col items-center px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:py-5 short:py-1.5" style={delay(250)}>
        <button
          type="button"
          onClick={() => setDockOpen((open) => !open)}
          aria-expanded={dockOpen}
          aria-label={dockOpen ? "Hide links" : "Show links"}
          className="flex h-8 cursor-pointer items-center justify-center px-6 md:hidden"
        >
          <Icon
            file="bottom-slide.svg"
            size={36}
            className={cn("h-5 transition-transform duration-300", !dockOpen && "rotate-180")}
          />
        </button>
        <div className={cn("dock w-full max-w-95", !dockOpen && "dock-closed")}>
          <div className="min-h-0 overflow-hidden md:overflow-visible">
            <div className="menu-container">
              <a href="/" aria-label="Home" className="dock-link">
                <Icon file="house.svg" />
              </a>
              <span aria-hidden className="h-8 w-px shrink-0 bg-gray-300/15" />
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="dock-link"
                >
                  <Icon file={item.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
