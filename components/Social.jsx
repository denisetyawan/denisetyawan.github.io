import Link from "next/link";

import { FaEnvelope, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";

const socials = [
  { icon: <FaEnvelope />, path: "mailto:denisetyawanseven@gmail.com" },
  { icon: <FaLinkedinIn />, path: "https://www.linkedin.com/in/denisetyawan/" },
  { icon: <FaPhoneAlt />, path: "tel:+6281215146102" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link key={index} href={item.path} className={iconStyles}>
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
