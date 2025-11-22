import styles from "../components/Contact_header.module.css";

const Contact_header = () => {
  return (
    <>
      <div className={`container ${styles.contact_section}`}>
        <h1>Contact Us</h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea
          perferendis molestias adipisci et corporis tempore ullam distinctio
          nostrum harum aperiam?
        </p>
      </div>
    </>
  );
};

export default Contact_header;
