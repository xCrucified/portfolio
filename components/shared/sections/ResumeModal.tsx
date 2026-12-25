"use client";

import ResumeCard from '../cards/resumeCard';

interface Props {
  className?: string;
  onClose: () => void;
}

export const ResumeModalWindow: React.FC<Props> = ({ className, onClose }) => {
    
  return (
    <ResumeCard className={className} onClose={onClose}/>
  );
};

export default ResumeModalWindow;
