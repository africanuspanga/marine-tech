import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { whatsappLink } from "@/content/site";

type Variant = "gold" | "ink" | "glass" | "outline" | "white";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-[#f5b457] shadow-[0_8px_24px_-10px_rgba(240,164,58,0.7)]",
  ink: "bg-ink text-white hover:bg-ink-2",
  glass: "bg-white/12 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:bg-white/20",
  outline: "bg-transparent text-ink ring-1 ring-inset ring-line hover:ring-ink/30 hover:bg-mist",
  white: "bg-white text-ink hover:bg-mist",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  icon?: "arrow" | "whatsapp" | "none";
  size?: "md" | "lg";
};

export function ButtonLink({
  variant = "gold",
  icon = "arrow",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const pad = size === "lg" ? "h-13 pl-6 pr-2 text-[15px]" : "h-11 pl-5 pr-1.5 text-sm";
  const external = typeof props.href === "string" && props.href.startsWith("http");
  return (
    <Link
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/btn inline-flex items-center gap-3 rounded-full font-semibold transition-colors duration-200 ${pad} ${variants[variant]} ${icon === "none" ? "pr-6" : ""} ${className}`}
    >
      <span>{children}</span>
      {icon !== "none" && (
        <span
          className={`grid place-items-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45 ${size === "lg" ? "size-9" : "size-8"} ${
            variant === "gold" || variant === "white" ? "bg-ink text-white" : variant === "ink" ? "bg-gold text-ink" : "bg-white text-ink"
          }`}
          aria-hidden
        >
          {icon === "whatsapp" ? (
            <MessageCircle className="size-4 group-hover/btn:-rotate-45 transition-transform duration-300" />
          ) : (
            <ArrowUpRight className="size-4" />
          )}
        </span>
      )}
    </Link>
  );
}

export function WhatsAppButton({
  message,
  variant = "glass",
  children = "WhatsApp us",
  size,
}: {
  message?: string;
  variant?: Variant;
  children?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <ButtonLink href={whatsappLink(message)} variant={variant} icon="whatsapp" size={size}>
      {children}
    </ButtonLink>
  );
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[13px] font-semibold tracking-wide ${
        tone === "light" ? "text-white/80" : "text-blue"
      }`}
    >
      <span className="brand-gradient h-1.5 w-5 rounded-full" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div className={`reveal flex flex-col gap-4 ${align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl"}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Tag
        className={`text-[2rem] leading-[1.1] font-semibold md:text-[2.6rem] ${tone === "light" ? "text-white" : ""}`}
      >
        {title}
      </Tag>
      {text && (
        <p className={`text-base leading-relaxed md:text-[17px] ${tone === "light" ? "text-white/75" : "text-body"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

export function NumberChip({ n, tone = "gold" }: { n: number; tone?: "gold" | "light" }) {
  return (
    <span
      className={`inline-grid size-9 place-items-center rounded-xl font-display text-[13px] font-bold ${
        tone === "gold" ? "bg-gold text-ink" : "bg-white/15 text-white"
      }`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}
