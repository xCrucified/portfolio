import Image from "next/image";
import { asset } from "@/lib/assets";
import { Label } from "../ui/label";
import Clock from "./clock";
import Icon from "./icon";

export const Header: React.FC = () => (
  <header className="header enter-down relative z-20 flex h-17 shrink-0 items-center justify-between rounded-b-lg border-b-2 border-[#382c3e] px-4 shadow-lg shadow-black/20 md:grid md:h-21 md:grid-cols-3 md:px-6 short:h-12">
    <div className="flex items-center gap-3 whitespace-nowrap">
      <Image
        src={asset("owner3.webp")}
        alt="Max Kononchuk"
        width={56}
        height={56}
        loading="eager"
        draggable={false}
        className="h-10 w-10 rounded-md object-cover md:h-14 md:w-14 short:h-9 short:w-9"
      />
      <div className="flex flex-col gap-1">
        <Label className="text-sm opacity-75 md:text-base">Max Kononchuk</Label>
        <Label className="text-xs opacity-55 md:text-sm short:hidden">Software developer</Label>
      </div>
    </div>

    <div className="flex h-8 items-center justify-center gap-2 justify-self-center rounded-sm border border-[#3b3340] bg-[#3b334050] px-3 md:h-10">
      <span className="status-dot h-2 w-2 rounded-full bg-[#1FAC71]" />
      <Label className="text-xs md:text-base">Available</Label>
    </div>

    <div className="hidden items-center justify-end gap-2 opacity-90 md:flex">
      <Icon file="clock-3.svg" />
      <Clock />
    </div>
  </header>
);

export default Header;
