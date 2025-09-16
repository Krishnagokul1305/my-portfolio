"use client";

import { Button } from "@/components/ui/button";

function SocialIcon({ link, children }) {
  return (
    <Button
      variant="icon"
      onClick={() => window.open(link)}
      className="bg-white/80 rounded-full hover:text-primary transform transition-transform duration-200 hover:scale-110"
    >
      {children}
    </Button>
  );
}

export default SocialIcon;
