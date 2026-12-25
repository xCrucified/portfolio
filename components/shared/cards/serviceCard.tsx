import CloseButton from "@/components/shared/closeButton";
import Icon from "@/components/shared/icon";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/imports";

interface Props {
  className?: string;
  onClose: () => void;
  services?: Service[];
}

interface Service {
  title: string;
  description: string;
  icon?: string;
}

export const ServiceCard: React.FC<Props> = ({
  className,
  onClose,
  services,
}) => {
  const displayServices = services?.slice(0, 4) ?? Array(4).fill(null);

  return (
    <section
      className={cn(
        "flex w-full min-h-0 flex-col p-3 sm:p-4 text-zinc-100 modal-bg",
        className
      )}
    >
      <div className="flex w-full justify-between items-center mb-3 shrink-0 px-1">
        <Label className="text-sm font-semibold tracking-widest uppercase text-zinc-400 sm:text-base">
          Services
        </Label>
        <CloseButton onClose={onClose} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 bg-[#110c17]/60 p-3 sm:p-5 rounded-xl border border-white/5 flex-1 min-h-0 scroll-area">
        {displayServices.map((service, idx) => (
          <div
            key={idx}
            className={cn(
              "flex flex-col justify-start items-start p-3 rounded-lg bg-white/[0.02] border border-white/5",
              !service && "hidden sm:flex opacity-0 pointer-events-none"
            )}
          >
            {service ? (
              <>
                {service.icon && (
                  <div className="flex items-center justify-center p-2 rounded-md bg-white/5 border border-white/5 mb-2 shrink-0">
                    <Icon file={service.icon} />
                  </div>
                )}
                <div className="flex flex-col gap-1 min-w-0 w-full">
                  <h3 className="text-sm sm:text-base font-medium text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
};
export default ServiceCard;
