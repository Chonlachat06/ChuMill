import React from 'react';

interface DoodleProps {
  className?: string;
}

export const ChuMillBee: React.FC<DoodleProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Dashed flight trail */}
    <path
      d="M5 45C15 50 22 40 27 34"
      stroke="#F6BE45"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    {/* Wings */}
    <ellipse
      cx="40"
      cy="21"
      rx="9"
      ry="12"
      transform="rotate(-22 40 21)"
      fill="#FFFFFF"
      stroke="#482719"
      strokeWidth="2.2"
    />
    <ellipse
      cx="51"
      cy="22"
      rx="8"
      ry="11"
      transform="rotate(18 51 22)"
      fill="#FFF7D6"
      stroke="#482719"
      strokeWidth="2.2"
    />
    {/* Body */}
    <ellipse
      cx="46"
      cy="35"
      rx="17"
      ry="13"
      transform="rotate(-10 46 35)"
      fill="#F6BE45"
      stroke="#482719"
      strokeWidth="2.4"
    />
    {/* Stripes */}
    <path
      d="M38 25C36 32 37 40 41 47"
      stroke="#482719"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M46 23C44 31 45 40 49 46"
      stroke="#482719"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Stinger */}
    <path d="M29 38L23 41L29 42Z" fill="#482719" />
    {/* Cute eye & cheek */}
    <circle cx="57" cy="31" r="2" fill="#482719" />
    <circle cx="55" cy="35" r="2.5" fill="#F15B98" fillOpacity="0.55" />
    {/* Antennae */}
    <path
      d="M58 24C60 19 63 17 66 17"
      stroke="#482719"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="66.5" cy="17" r="2" fill="#F15B98" />
  </svg>
);

export const SparkleStar: React.FC<DoodleProps & { color?: string }> = ({
  className = 'w-6 h-6',
  color = '#F6BE45',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2C16.8 10.5 21.5 15.2 30 16C21.5 16.8 16.8 21.5 16 30C15.2 21.5 10.5 16.8 2 16C10.5 15.2 15.2 10.5 16 2Z"
      fill={color}
    />
  </svg>
);

export const VanillaBlossom: React.FC<DoodleProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Petals */}
    <path
      d="M32 8C37 16 37 24 32 30C27 24 27 16 32 8Z"
      fill="#FFFFFF"
      stroke="#E6D5A7"
      strokeWidth="1.8"
    />
    <path
      d="M54 24C45 29 38 30 33 27C37 20 45 19 54 24Z"
      fill="#FFFFFF"
      stroke="#E6D5A7"
      strokeWidth="1.8"
    />
    <path
      d="M46 50C39 43 35 37 35 31C42 32 47 40 46 50Z"
      fill="#FFFFFF"
      stroke="#E6D5A7"
      strokeWidth="1.8"
    />
    <path
      d="M18 50C17 40 22 32 29 31C29 37 25 43 18 50Z"
      fill="#FFFFFF"
      stroke="#E6D5A7"
      strokeWidth="1.8"
    />
    <path
      d="M10 24C19 19 27 20 31 27C26 30 19 29 10 24Z"
      fill="#FFFFFF"
      stroke="#E6D5A7"
      strokeWidth="1.8"
    />
    {/* Center */}
    <circle cx="32" cy="30" r="5.5" fill="#F6BE45" />
    <circle cx="32" cy="30" r="2.2" fill="#FFF7D6" />
  </svg>
);

export const HoneycombCluster: React.FC<DoodleProps> = ({ className = 'w-32 h-32' }) => (
  <svg
    viewBox="0 0 120 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <polygon
      points="35,10 55,22 55,44 35,56 15,44 15,22"
      fill="#F6BE45"
      fillOpacity="0.24"
      stroke="#F6BE45"
      strokeWidth="1.8"
    />
    <polygon
      points="75,10 95,22 95,44 75,56 55,44 55,22"
      fill="#F6BE45"
      fillOpacity="0.16"
      stroke="#F6BE45"
      strokeWidth="1.8"
    />
    <polygon
      points="55,44 75,56 75,78 55,90 35,78 35,56"
      fill="#F6BE45"
      fillOpacity="0.28"
      stroke="#F6BE45"
      strokeWidth="1.8"
    />
    <polygon
      points="95,44 115,56 115,78 95,90 75,78 75,56"
      fill="#F6BE45"
      fillOpacity="0.14"
      stroke="#F6BE45"
      strokeWidth="1.8"
    />
  </svg>
);

export const HeartDoodle: React.FC<DoodleProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 23C14 23 3 16.5 3 9.2C3 5.8 5.6 3.2 8.8 3.2C10.9 3.2 12.8 4.4 14 6.2C15.2 4.4 17.1 3.2 19.2 3.2C22.4 3.2 25 5.8 25 9.2C25 16.5 14 23 14 23Z"
      stroke="#F15B98"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HoneyDrop: React.FC<DoodleProps> = ({ className = 'w-7 h-9' }) => (
  <svg
    viewBox="0 0 28 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 3C14 3 25 16.5 25 23.5C25 29.6 20.1 34 14 34C7.9 34 3 29.6 3 23.5C3 16.5 14 3 14 3Z"
      fill="#F6BE45"
    />
    <path
      d="M10 21C10 24.5 11.5 27 13.5 28"
      stroke="#FFF7D6"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
