import React from "react";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

interface SocialMediaProps {
  settings: {
    facebook_url?: string;
    instagram_url?: string;
    whatsapp?: string;
    linkedin_url?: string;
  };
}

export default function SocialMedia({ settings }: SocialMediaProps) {
  return (
    <div className="flex space-x-4 text-xl mt-4">
      {settings.facebook_url && (
        <a
          href={settings.facebook_url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple-300"
        >
          <FaFacebookF />
        </a>
      )}
      {settings.instagram_url && (
        <a
          href={settings.instagram_url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple-300"
        >
          <FaInstagram />
        </a>
      )}
      {settings.whatsapp && (
        <a
          href={`https://wa.me/${settings.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple-300"
        >
          <FaWhatsapp />
        </a>
      )}
      {settings.linkedin_url && (
        <a
          href={settings.linkedin_url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple-300"
        >
          <FaLinkedinIn />
        </a>
      )}
    </div>
  );
}
