<<<<<<< HEAD
<<<<<<< HEAD
import React from 'react'
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

const Button = ({
  children,
  variant,
  className = "",
  onClick,
  type = "button",
}) => {
  let buttonStyle = "";

  if (variant === "primary") {
    buttonStyle = "bg-green-800 text-white";
  } else if (variant === "secondary") {
    buttonStyle = "bg-gray-700 text-white";
  } else if (variant === "danger") {
    buttonStyle = "bg-red-500 h-10 text-sm text-center text-white";
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${buttonStyle}
        px-4
        py-3
        rounded-full
        m-2
        font-medium
        cursor-pointer
        transition-all
        duration-300
        hover:opacity-90
        ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

