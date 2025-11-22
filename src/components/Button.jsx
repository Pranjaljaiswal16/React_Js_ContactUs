import styles from "../components/Button.module.css";

const Button = (props) => {
  // const text = props.text;
  // const icons = props.icons;
  // const isOutline = props.isOutline;

  const { text, icons, isOutline, ...rest } = props;

  return (
    <button
      {...rest}
      className={isOutline ? styles.white_btn : styles.primary_btn}
    >
      {props.icons}
      {props.text}
    </button>
  );
};

export default Button;
