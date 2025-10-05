import React from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Contact = () => {
  // https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7b6e5abf-ecd8-478f-ae3d-43a4827d4689");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.success(data.message);
      setResult("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden"
      id="Contact"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center text-amber-900">
        Contact{" "}
        <span className="underline underline-offset-4 decoration-1 under font-light text-amber-900">
          With Us
        </span>
      </h1>
      <p className="text-center text-amber-600 mb-12 max-w-80 mx-auto">
        Ready to Make a Move? Let's Build Your Future Together
      </p>

      <form
        onSubmit={onSubmit}
        action=""
        className="max-w-2xl mx-auto text-amber-800 pt-8 "
      >
        <div className="flex flex-wrap">
          <div className="w-full md:w-1/2 text-left text-amber-900">
            Your Name
            <input
              className="w-full border border-amber-600 rounded py-3 px-4 mt-2 focus:outline-none"
              type="text"
              name="Name"
              placeholder="Your name"
              required
            />
          </div>
          <div className="w-full md:w-1/2 text-left text-amber-900 md:pl-4">
            Your Email
            <input
              className="w-full border border-amber-600 rounded py-3 px-4 mt-2 focus:outline-none"
              type="email"
              name="Email"
              placeholder="Your email"
              required
            />
          </div>
        </div>

        <div className="my-6 text-left">
          Message
          <textarea
            className="w-full border border-amber-600 rounded py-3 px-4 mt-2 h-48 resize-none focus:outline-none"
            name="Message"
            placeholder="Message"
            required
            s
          ></textarea>
        </div>

        <button className="bg-amber-600 text-white py-2 px-12 mb-10 rounded">
          {result ? result : "Send Message"}
        </button>
      </form>
    </motion.div>
  );
};

export default Contact;
