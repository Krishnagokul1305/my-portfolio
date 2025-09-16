import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

function ButtonWithArrow({ className, children }) {
  return (
    <Button
      className={`group inline-flex items-center text-lg gap-2 px-6 py-3 font-medium transition-all duration-300 ${className}`}
    >
      {children}{" "}
      <ArrowUpRight className="w-10 h-10 group-hover:rotate-45 transition-transform duration-300 ease-in-out" />
    </Button>
  );
}

export default ButtonWithArrow;
