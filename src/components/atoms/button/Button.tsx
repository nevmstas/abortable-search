import stylesBtn from "./Button.module.css";
import type { ButtonHTMLAttributes } from "react";

const Button = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { className, ...rest } = props;
  return <button className={`${stylesBtn.btn} ${className ?? ""}`} {...rest} />;
};

export default Button;
