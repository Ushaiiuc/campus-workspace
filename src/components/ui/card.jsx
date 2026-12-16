import * as React from "react";
import { cn } from "@/lib/utils";

const mk = (tag, base, name) => {
  const C = React.forwardRef(({ className, ...props }, ref) =>
    React.createElement(tag, { ref, className: cn(base, className), ...props })
  );
  C.displayName = name;
  return C;
};

export const Card = mk("div", "rounded-lg border bg-card text-card-foreground shadow-sm", "Card");
export const CardHeader = mk("div", "flex flex-col space-y-1.5 p-5", "CardHeader");
export const CardTitle = mk("h3", "text-lg font-semibold leading-tight", "CardTitle");
export const CardDescription = mk("p", "text-sm text-muted-foreground", "CardDescription");
export const CardContent = mk("div", "p-5 pt-0", "CardContent");
export const CardFooter = mk("div", "flex items-center p-5 pt-0", "CardFooter");
