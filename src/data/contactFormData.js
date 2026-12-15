export const contactInfo = [
  {
    label: "Email",
    value: "hello@example.com",
    href: "mailto:hello@example.com",
    icon: "mail",
  },
  {
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    icon: "phone",
  },
  {
    label: "Location",
    value: "Pune, India",
    href: "https://maps.google.com/?q=Pune",
    icon: "map-pin",
  },
];

export const content = {
  eyebrow: "LET'S CONNECT",
  heading: "Have a project in mind?",
  description:
    "Have a question, an idea, or want to work together? Send me a message and I'll get back to you as soon as possible.",
  cardTitle: "Send me a message",
  cardDescription: "Fill in the details below and I'll get back to you.",
  buttonText: "Send Message",
  footer: "I usually respond within 1–2 business days.",
  labels: {
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    phone: "Phone number",
    message: "Your message",
  },
  placeholders: {
    name: "Jane Doe",
    email: "jane@example.com",
    subject: "Project inquiry",
    phone: "+91 98765 43210",
    message: "Tell me about your project...",
  },
  requiredMark: "*",
  characterLimit: 1000,
  toast: {
    validation: "Please correct the errors in the form.",
    success: "Your message was sent successfully!",
    setup: "EmailJS is not configured. Check your .env file.",
    failure: "Unable to send your message. Please try again.",
    close: "Close notification",
  },
  setupNotice:
    "EmailJS setup is incomplete. Configure the three VITE_EMAILJS variables in your .env file.",
  sendingLabel: "Sending...",
};
