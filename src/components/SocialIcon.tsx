import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Mail } from 'lucide-react';
import type { SocialId } from '../data/personal';

interface SocialIconProps {
  id: SocialId;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ id, className = 'h-4 w-4' }) => {
  if (id === 'github') return <FaGithub className={className} aria-hidden="true" />;
  if (id === 'linkedin') return <FaLinkedin className={className} aria-hidden="true" />;
  return <Mail className={className} aria-hidden="true" />;
};
