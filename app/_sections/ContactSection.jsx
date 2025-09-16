import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { ContactForm } from "../_components/ContactForm";
import SocialIcon from "../_components/SocialIcon";

function ContactSection() {
  return (
    <div className="min-h-screen bg-primary relative py-8 md:px-8 px-5 overflow-hidden">
      {/* Background SVG on top of background but below text */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-50 z-0"
      >
        <filter id="a">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".65"
            numOctaves="3"
            stitchTiles="stitch"
          ></feTurbulence>
        </filter>
        <rect width="100%" height="100%" filter="url(#a)"></rect>
      </svg>

      {/* Content on top of SVG */}
      <div className="mx-auto px-4 py-8 lg:py-16 relative z-10">
        <div className="mb-10 lg:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-semibold text-black text-balance">
            Get in <span className="text-white">/touch/.</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
          {/* Left Column - Info */}
          <div className="space-y-8 flex flex-col justify-between text-black">
            <p className="text-lg lg:text-xl leading-relaxed max-w-md">
              Got a cool idea or challenge? I’m always excited to collaborate,
              learn, and create something meaningful together. Reach out and
              let&apos;s chat!
            </p>
            <div className="space-x-4">
              <SocialIcon link={""}>
                <Mail />
              </SocialIcon>
              <SocialIcon link={""}>
                <Github />
              </SocialIcon>
              <SocialIcon link={""}>
                <Linkedin />
              </SocialIcon>
              <SocialIcon link={""}>
                <Phone />
              </SocialIcon>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:pl-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
