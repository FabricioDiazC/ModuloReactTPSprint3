import React from "react";

const Button = ({ text, onClick, color = "red", className = "" }) => {

  const colors = {
    red: "bg-red-500 hover:bg-red-600",
    amber: "bg-amber-500 hover:bg-amber-600",
  };

  return (
    <button
      onClick={onClick}
      className={`${colors[color]} text-white px-2 py-1 rounded mt-2 transition-colors ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;