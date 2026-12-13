import Contact from "@/components/contact/contact";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact | Saif Ur Rehman",
  description: "Contact Saif Ur Rehman in Sargodha, Pakistan, about web development, mobile apps, and AI integration.",
};
const ContactPage = () => {
  return (
    <section className="py-16 md:py-24 flex flex-col justify-center items-center">
      <Contact />
    </section>
  );
};

export default ContactPage;
