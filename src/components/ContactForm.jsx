import styles from "../components/ContactForm.module.css";
import { MdOutlineMessage } from "react-icons/md";
import { MdCall } from "react-icons/md";
import Button from "./Button";
import Service from "../assets/Service.svg";
import { useState } from "react";

const ContactForm = () => {
  const [Name, setName] = useState("Pranjal");
  const [email, setemail] = useState("Pranjal@123gmail.com");
  const [text, settext] = useState("ABCDEFGHIJK");

  const onViacallHandler = () => {
    console.log("I am Via Call");
  };

  const submitHandler = (e) => {
    e.preventDefault();

    setName(e.target[0].value);

    setemail(e.target[1].value);
    settext(e.target[2].value);

    // console.log("text", e.target[0].value);
    // console.log("email", e.target[1].value);
    // console.log("text", e.target[2].value);
  };
  return (
    <>
      <section className={styles.container}>
        <div className={styles.contact_form}>
          <div className={styles.top_btn}>
            <Button
              text="VIA SUPPORT CHAT"
              icons={<MdOutlineMessage fontSize={"24px"} />}
            />

            <Button
              onClick={onViacallHandler}
              text="VIA CALL"
              icons={<MdCall fontSize={"24px"} />}
            />
          </div>

          <Button
            isOutline={true}
            text="VIA EMAIL FORM"
            icons={<MdOutlineMessage fontSize={"24px"} />}
          />

          <form onSubmit={submitHandler}>
            <div className={styles.form_control}>
              <label htmlFor="name">Name</label>
              <input type="text" name="name" />
            </div>

            <div className={styles.form_control}>
              <label htmlFor="name">Email</label>
              <input type="email" name="email" />
            </div>

            <div className={styles.form_control}>
              <label htmlFor="name">Text</label>
              <textarea name="text" rows={6} />
            </div>

            <div style={{ display: "flex", justifyContent: "end" }}>
              <Button text="Submit Button" />
            </div>
          </form>

          <div>{`${Name}, ${email},${text}`}</div>
        </div>

        <div className={styles.contact_image}>
          <img src={Service} alt="left img" />
        </div>
      </section>
    </>
  );
};

export default ContactForm;
