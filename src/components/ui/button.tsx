import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/format";

type Variant = "solid" | "outline" | "ghost" | "light";

const styles: Record<Variant, string> = {
  solid: "bg-espresso text-ivory hover:bg-[#3a302a] disabled:bg-taupe",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
  ghost: "text-charcoal px-0! hover:opacity-70",
  light: "bg-warm-white text-espresso hover:bg-ivory",
};

const base =
  "label inline-flex min-h-12 items-center justify-center gap-2.5 px-7 transition-[background-color,color,opacity,transform] duration-300 active:scale-[0.985] disabled:cursor-not-allowed";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = "solid", className, ...props }, ref) {
  return <button ref={ref} className={cn(base, styles[variant], className)} {...props} />;
});

export function ButtonLink({ variant = "solid", className, href, ...props }: React.ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link href={href} className={cn(base, styles[variant], className)} {...props} />;
}
