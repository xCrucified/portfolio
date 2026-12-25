"use client";

import ContactCard from '../cards/contactCard';

interface Props {
  className?: string;
  onClose: () => void;
}

export const ContactModalWindow: React.FC<Props> = ({ className, onClose }) => {
  return (
    <ContactCard className={className} onClose={onClose} />
  );
};

export default ContactModalWindow;
