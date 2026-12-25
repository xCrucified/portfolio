"use client";

import CloseButton from "@/components/shared/closeButton";
import Image from "next/image";
import { asset } from "@/lib/assets";
import Icon from "@/components/shared/icon";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/imports";
import React, { useRef, useState, useEffect } from "react";

interface Props {
  className?: string;
  onClose: () => void;
  skills?: {
    title: string;
    description: string;
    icon?: string;
  }[];
}

export const SkillCard: React.FC<Props> = ({ className, onClose, skills = [] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);

  const totalItems = skills.length;

  const scrollToIndex = (index: number) => {
    const el = containerRef.current;
    if (!el || totalItems === 0) return;

    const itemWidth = el.clientWidth; 
    
    el.scrollTo({ left: index * itemWidth, behavior: "smooth" });
    setScrollIndex(index);
  };

  const scrollLeft = () => {
    if (scrollIndex > 0) scrollToIndex(scrollIndex - 1);
  };

  const scrollRight = () => {
    if (scrollIndex < totalItems - 1) scrollToIndex(scrollIndex + 1);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const itemWidth = el.clientWidth;
      if (itemWidth > 0) {
        const newIndex = Math.round(el.scrollLeft / itemWidth);
        setScrollIndex(newIndex);
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  if (totalItems === 0) {
    return (
      <section className={cn("flex w-full min-h-0 flex-col p-3 sm:p-4 text-zinc-100 modal-bg", className)}>
        <div className="flex items-center justify-between p-1 shrink-0 mb-3">
          <Label className="text-sm font-semibold tracking-widest uppercase text-zinc-400 sm:text-base">Skills</Label>
          <CloseButton onClose={onClose} />
        </div>
        <div className="text-center text-zinc-500 text-sm p-8 flex-1 flex items-center justify-center">No skills available.</div>
      </section>
    );
  }

  return (
    <section className={cn("flex w-full min-h-0 flex-col p-3 sm:p-4 text-zinc-100 modal-bg", className)}>
      <div className="flex items-center justify-between shrink-0 px-1 mb-3">
        <Label className="text-sm font-semibold tracking-widest uppercase text-zinc-400 sm:text-base">Skills</Label>
        <CloseButton onClose={onClose} />
      </div>

      <div className="@container relative flex items-center justify-center w-full min-h-64 sm:min-h-56 short:min-h-0 bg-[#110c17]/60 rounded-xl border border-white/5 overflow-hidden flex-1 min-h-0">
        <div
          ref={containerRef}
          className="flex w-full h-full overflow-x-auto overscroll-x-contain snap-x snap-mandatory rounded-xl"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="shrink-0 w-full h-full snap-start flex flex-col @md:flex-row items-center justify-center px-14 py-4 gap-4 sm:gap-6 scroll-area"
              style={{ scrollSnapAlign: "start" }}
            >
              {skill.icon && (
                <Image
                  draggable={false}
                  src={asset(skill.icon)}
                  alt=""
                  width={160}
                  height={160}
                  className="object-contain w-28 h-28 @md:w-36 @md:h-36 short:w-24 short:h-24 rounded-lg pointer-events-none shrink-0"
                />
              )}
              <div className="flex flex-col items-center @md:items-start text-center @md:text-left gap-1 sm:gap-2 min-w-0 max-w-xs @md:max-w-none">
                <h3 className="select-none text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-white w-full">
                  {skill.title}
                </h3>
                <p className="select-none text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between w-full h-full absolute top-0 left-0 items-center z-10 px-1 pointer-events-none">
          <button
            onClick={scrollLeft}
            className={cn(
              "p-3 transition pointer-events-auto rounded-lg bg-black/20 hover:bg-black/40 active:scale-90",
              scrollIndex > 0
                ? "cursor-pointer opacity-100"
                : "opacity-0 pointer-events-none invisible"
            )}
            aria-label="Scroll left"
          >
            <Icon file="arrow-left.svg" size={20} />
          </button>
          <button
            onClick={scrollRight}
            className={cn(
              "p-3 transition pointer-events-auto rounded-lg bg-black/20 hover:bg-black/40 active:scale-90",
              scrollIndex < totalItems - 1
                ? "cursor-pointer opacity-100"
                : "opacity-0 pointer-events-none invisible"
            )}
            aria-label="Scroll right"
          >
            <Icon file="arrow-right.svg" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SkillCard;
