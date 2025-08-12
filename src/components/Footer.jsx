import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-500 py-6 text-center">
      Feito com <Heart className="inline h-4 w-4 text-red-500" /> para estudo e trabalho diário • PromptLab v1.0
    </footer>
  );
};

export default Footer;
