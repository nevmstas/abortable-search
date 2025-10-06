import { forwardRef, InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { leftIcon, rightSlot, className, ...rest },
  ref,
) {
  return (
    <div className={`${styles.wrapper} ${className ?? ""}`}>
      {leftIcon ? <span className={styles.left}>{leftIcon}</span> : null}
      <input ref={ref} className={styles.input} {...rest} />
      {rightSlot ? <span className={styles.right}>{rightSlot}</span> : null}
    </div>
  );
});

export default Input;
