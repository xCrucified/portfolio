import Icon from "./icon";

export const CloseButton: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <button
    type="button"
    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-[#1a131f] transition hover:bg-white/10 active:scale-90 lg:h-8 lg:w-8"
    onClick={onClose}
    aria-label="Close window"
  >
    <Icon file="x.svg" size={16} />
  </button>
);

export default CloseButton;
