import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

export default function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  useEffect(() => {
    document.title = "Contact — AEVON";
  }, []);

  const update = ({ target }) =>
    setValues((current) => ({ ...current, [target.name]: target.value }));
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "Please enter a valid email address.";
    if (!values.subject.trim()) next.subject = "Please enter a subject.";
    if (!values.message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmittedName(values.name);
      setSubmitted(true);
      setValues({ name: "", email: "", phone: "", subject: "", message: "" });
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="contact-page page"
    >
      <section className="contact-header">
        <p className="eyebrow">CONCIERGE</p>
        <h1>LET'S TALK TIME</h1>
        <p>Have a question about Aevon? We'd love to hear from you.</p>
      </section>
      <section className="contact-grid section">
        <div className="contact-details">
          <p className="eyebrow">CONTACT INFORMATION</p>
          <h2>
            A conversation,
            <br />
            on your terms.
          </h2>
          <div className="contact-detail">
            <span>Email</span>
            <a href="mailto:arjit@aevon.com">arjitsrivastava@gmail.com</a>
          </div>
          <div className="contact-detail">
            <span>Telephone</span>
            <a href="tel:+442079460240">+91 9306158152</a>
          </div>
          <div className="contact-detail">
            <span>Flagship</span>
            <p>
              Sector 76, Noida
              <br />
              Uttar Pradesh
            </p>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          {submitted ? (
            <motion.div
              className="form-success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
            >
              <span>
                <Check />
              </span>
              <p className="eyebrow">MESSAGE RECEIVED</p>
              <h2>Thank you, {submittedName}.</h2>
              <p>
                Your enquiry has been noted. Our concierge will be in touch
                shortly.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => setSubmitted(false)}
              >
                Send another message <ArrowUpRight />
              </button>
            </motion.div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Full Name *
                  <input
                    name="name"
                    value={values.name}
                    onChange={update}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <small>{errors.name}</small>}
                </label>
                <label>
                  Email Address *
                  <input
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={update}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <small>{errors.email}</small>}
                </label>
              </div>
              <div className="form-row">
                <label>
                  Phone Number
                  <input
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={update}
                  />
                </label>
                <label>
                  Subject *
                  <input
                    name="subject"
                    value={values.subject}
                    onChange={update}
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject && <small>{errors.subject}</small>}
                </label>
              </div>
              <label>
                Message *
                <textarea
                  name="message"
                  rows="6"
                  value={values.message}
                  onChange={update}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <small>{errors.message}</small>}
              </label>
              <button className="button button--light" type="submit">
                Send Enquiry <ArrowUpRight />
              </button>
            </>
          )}
        </form>
      </section>
    </motion.main>
  );
}
