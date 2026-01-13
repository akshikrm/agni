import React, { useState } from "react";
import { TextField, Button, Grid, Box } from "@mui/material";
import { Send, Mail, Phone, MapPin } from "lucide-react";

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent to Agni IT Solutions.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-rose-600" size={20} />,
      label: "Email",
      value: "hello@agni-it.com",
    },
    {
      icon: <Phone className="text-rose-600" size={20} />,
      label: "Phone",
      value: "+1 (555) 0123 456",
    },
    {
      icon: <MapPin className="text-rose-600" size={20} />,
      label: "Address",
      value: "123 Inkwell St, London, UK",
    },
  ];

  return (
    <section
      id="contact"
      className={`py-24 ${darkMode ? "bg-zinc-800/50" : "bg-rose-50/50"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2
                className={`text-4xl font-bold serif-font ${darkMode ? "text-white" : "text-zinc-900"}`}
              >
                Get in
                <span className="text-rose-600 dark:text-rose-400">Touch</span>
              </h2>
              <p
                className={`text-lg ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}
              >
                Have a project or manuscript that needs expertise? We're always
                excited to hear from fellow innovators and book lovers.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-xl ${darkMode ? "bg-zinc-700" : "bg-white shadow-sm"}`}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-widest ${darkMode ? "text-zinc-500" : "text-zinc-400"}`}
                    >
                      {info.label}
                    </p>
                    <p
                      className={`font-semibold ${darkMode ? "text-zinc-200" : "text-zinc-800"}`}
                    >
                      {info.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`p-8 rounded-3xl border-2 border-dashed ${darkMode ? "border-zinc-700 bg-zinc-800/50" : "border-rose-200 bg-white"}`}
            >
              <h4
                className={`font-bold mb-2 ${darkMode ? "text-zinc-200" : "text-zinc-800"}`}
              >
                Submissions & Queries
              </h4>
              <p
                className={`text-sm ${darkMode ? "text-zinc-400" : "text-zinc-500"}`}
              >
                For manuscript submissions, please include a sample, synopsis,
                and author bio. For IT queries, describe your project
                requirements in detail.
              </p>
            </div>
          </div>

          <div
            className={`p-8 md:p-12 rounded-3xl shadow-xl ${darkMode ? "bg-zinc-800 border border-zinc-700" : "bg-white border border-rose-100"}`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                variant="outlined"
                required
                InputProps={{
                  style: { color: darkMode ? "#fff" : "#000" },
                }}
                InputLabelProps={{
                  style: { color: darkMode ? "#a1a1aa" : "#71717a" },
                }}
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
                required
                InputProps={{
                  style: { color: darkMode ? "#fff" : "#000" },
                }}
                InputLabelProps={{
                  style: { color: darkMode ? "#a1a1aa" : "#71717a" },
                }}
              />
              <TextField
                fullWidth
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                variant="outlined"
                required
                InputProps={{
                  style: { color: darkMode ? "#fff" : "#000" },
                }}
                InputLabelProps={{
                  style: { color: darkMode ? "#a1a1aa" : "#71717a" },
                }}
              />
              <TextField
                fullWidth
                label="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                multiline
                rows={4}
                variant="outlined"
                required
                InputProps={{
                  style: { color: darkMode ? "#fff" : "#000" },
                }}
                InputLabelProps={{
                  style: { color: darkMode ? "#a1a1aa" : "#71717a" },
                }}
              />
              <div className="pt-4">
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 py-4 font-bold rounded-xl"
                  endIcon={<Send size={20} />}
                >
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
