import { asset } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface Props {
  /** SVG file name in the Blob store, e.g. "x.svg" */
  file: string;
  size?: number;
  className?: string;
}

/** Decorative SVG icon. The control around it carries the accessible name. */
export const Icon: React.FC<Props> = ({ file, size = 24, className }) => (
  <img
    src={asset(file)}
    alt=""
    width={size}
    height={size}
    decoding="async"
    draggable={false}
    className={cn("pointer-events-none object-contain", className)}
  />
);

export default Icon;
