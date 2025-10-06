import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

export const Card = ({
  children,
  className,
  ...rest
}: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={`${styles.card} ${className ?? ""}`} {...rest}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children }: { children: ReactNode }) => {
  return <div className={styles.title}>{children}</div>;
};

export const CardDescription = ({ children }: { children: ReactNode }) => {
  return <div className={styles.desc}>{children}</div>;
};
