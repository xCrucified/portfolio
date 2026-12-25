import CloseButton from "@/components/shared/closeButton";
import { asset } from "@/lib/assets";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/imports";
import React from "react";

interface Props {
  textarea?: string[];
  className?: string;
  onClose: () => void;
}

export const ExperienceCard: React.FC<Props> = ({
  className,
  onClose,
  textarea,
}) => {
  return (
    <section
      className={cn(
        "flex w-full min-h-0 flex-col p-3 sm:p-4 text-zinc-100 modal-bg",
        className
      )}
    >
      <div className="flex w-full justify-between items-center mb-3 shrink-0 px-1">
        <Label className="text-sm font-semibold tracking-widest uppercase text-zinc-400 sm:text-base">
          Experiences
        </Label>
        <CloseButton onClose={onClose} />
      </div>

      <div className="bg-[#110c17]/60 w-full h-full rounded-xl p-3 sm:p-5 scroll-area flex-1 min-h-0">
        <div className="w-full mb-5 aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-white/5">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={asset("experiencePanel.webp")}
            src={asset("experiencePanel.mp4")}
            className="w-full h-full object-cover pointer-events-none"
          />
        </div>

        <div className="w-full">
          <ul className="list-inside list-decimal space-y-3 text-zinc-300 font-light leading-relaxed">
            {textarea && textarea.length > 0 ? (
              textarea.map((text, index) => (
                <li key={index} className="text-sm sm:text-base leading-relaxed break-words">
                  <span className="text-zinc-100">{text}</span>
                  {index !== textarea.length - 1 && (
                    <hr className="mt-3 border-t border-white/5 opacity-50" />
                  )}
                </li>
              ))
            ) : (
              <div className="text-zinc-500 text-sm">No experiences listed.</div>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ExperienceCard;
