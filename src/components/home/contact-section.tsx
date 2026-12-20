import MessageForm from "@/components/contact/message-form";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-2">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p
            className="text-muted-foreground max-w-xl mx-auto "
            style={{ animationDelay: "200ms" }}
          >
            Tell me about your project below or email me at{" "}
            <a className="underline" href="mailto:saifurrehman7224@gmail.com">saifurrehman7224@gmail.com</a>.
          </p>
        </div>

        <div
          className="bg-card rounded-lg shadow-sm p-6 md:p-8 max-w-xl mx-auto ring-transition "
          style={{ animationDelay: "300ms" }}
        >
          <MessageForm />
        </div>
      </div>
    </section>
  );
}
