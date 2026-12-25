import { Label } from "../ui/label";

export const Footer: React.FC = () => (
  <footer className="pointer-events-none absolute bottom-4 left-6 hidden lg:block">
    <Label className="text-sm font-light opacity-40">
      © {new Date().getFullYear()} Max Kononchuk. All rights reserved.
    </Label>
  </footer>
);

export default Footer;
