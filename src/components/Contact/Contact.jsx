
import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane
} from "react-icons/fa";

import "./Contact.css";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Submit contact form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    setStatus({
      type: "",
      message: ""
    });

    try {

      const templateParams = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message
      };

      const response = await emailjs.send(
        "service_f87fh61",
        "template_3r0248r",
        templateParams,
        {
          publicKey: "cgZzUguD1kvYAICGV"
        }
      );

      console.log("Email sent:", response);

      setStatus({
        type: "success",
        message: "Message sent successfully! Thank you for contacting me."
      });

      // Reset form after successful email
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

    } catch (error) {

      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: `Email Error: ${
          error.text || error.message || "Please try again."
        }`
      });

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        {/* Heading */}

        <div className="contact-heading">

          <span>GET IN TOUCH</span>

          <h2>
            Contact <span>Me</span>
          </h2>

          <p>
            Have a project or job opportunity?
            Feel free to send me a message.
          </p>

        </div>

        <div className="contact-content">

          {/* Left Side - Contact Details */}

          <div className="contact-info">

            <h3>Let's Talk</h3>

            <p className="contact-info-text">
              I am a MERN Stack Developer looking for
              fresher opportunities and web development
              projects. Feel free to contact me.
            </p>

            <div className="contact-info-item">

              <div className="contact-info-icon">
                <FaEnvelope />
              </div>

              <div>
                <h4>Email</h4>
                <p>amityadav081440@gmail.com</p>
              </div>

            </div>

            <div className="contact-info-item">

              <div className="contact-info-icon">
                <FaPhone />
              </div>

              <div>
                <h4>Phone</h4>
                <p>Add your phone number here</p>
              </div>

            </div>

            <div className="contact-info-item">

              <div className="contact-info-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h4>Location</h4>
                <p>Aligarh, Uttar Pradesh, India</p>
              </div>

            </div>

          </div>

          {/* Right Side - Contact Form */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <h3>Send Me a Message</h3>

            <div className="contact-input-row">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="contact-input-row">

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />

            </div>

            <textarea
              name="message"
              placeholder="Write your message here..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            />

            {/* Success and Error Messages */}

            {status.message && (
              <p className={`contact-status ${status.type}`}>
                {status.message}
              </p>
            )}

            {/* Submit Button */}

            <button
              type="submit"
              disabled={loading}
            >

              {loading ? "Sending..." : "Send Message"}

              {!loading && <FaPaperPlane />}

            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;
