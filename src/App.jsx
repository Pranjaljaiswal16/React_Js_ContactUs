import "./App.css";
import Contact_header from "./components/Contact_header";
import ContactForm from "./components/ContactForm";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />

      <main className="main_container">
        <Contact_header />
        <ContactForm />
      </main>
    </div>
  );
};

export default App;
