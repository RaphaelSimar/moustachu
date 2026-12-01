// section-title.tsx
import { ReactNode } from "react";
import { Title } from "./title";

type SectionTitleProps = {
  icon: ReactNode;
  children: ReactNode;
  color?: string;
};

export function SectionTitle({ icon, children, color }: SectionTitleProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-6 md:text-left">
      {icon}
      <Title color={color}>{children}</Title>
    </div>
  );
}
