"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Mail, MapPin, Link2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast("Form preview complete", {
        description: "No message was sent. Email me at saifurrehman7224@gmail.com.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 1500);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="py-8 md:py-0 px-5 lg:px-0">
      <div className="container max-w-6xl mx-auto">
        <Button asChild variant="ghost" className="mb-6 scale-transition -ml-3">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 ">
              Get In Touch
            </h1>

            <p
              className="text-muted-foreground mb-8 max-w-md "
              style={{ animationDelay: "200ms" }}
            >
              Building a web or mobile app, or adding AI to an existing product?
              Email me or message me on LinkedIn. Tell me what you’re building
              and where you’d like my help.
            </p>

            <div className="space-y-6 " style={{ animationDelay: "300ms" }}>
              <div className="flex items-start space-x-4">
                <div className="bg-secondary dark:bg-accent p-3 rounded-full">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-muted-foreground">
                    <a
                      href="mailto:saifurrehman7224@gmail.com"
                      className="hover-underline"
                    >
                      saifurrehman7224@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-secondary dark:bg-accent p-3 rounded-full">
                  <Link2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">Profiles</h3>
                  <p className="text-muted-foreground">
                    <a href="https://www.linkedin.com/in/saif-ur-rehman-733138284/" className="hover-underline">
                      LinkedIn
                    </a>
                    {" · "}
                    <a href="https://github.com/SaifIsCoder" className="hover-underline">
                      GitHub
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-secondary dark:bg-accent p-3 rounded-full">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">Location</h3>
                  <p className="text-muted-foreground">
                    Sargodha, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-12 aspect-w-16 aspect-h-9 "
              style={{ animationDelay: "400ms" }}
            >
              <iframe
                title="Map of Sargodha, Pakistan"
                className="w-full h-64 md:h-80 rounded-lg border border-border"
                src="https://www.google.com/maps?q=Sargodha%2C%20Pakistan&amp;z=12&amp;output=embed"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div
            className="bg-card rounded-lg shadow-sm p-6 md:p-8 ring-transition "
            style={{ animationDelay: "500ms" }}
          >
            <h2 className="text-2xl font-bold mb-6">Contact Form Preview</h2>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Web app, mobile app, or AI integration"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Preview only. Please email me directly to send a message."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-full scale-transition"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Testing..." : "Test Form"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
