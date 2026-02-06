const Button = ({
  children,
  variant = "primary",
  className = "",
}) => {
  const base =
    "px-6 py-3 rounded-md font-semibold transition duration-200";

  const variants = {
    primary:
      "bg-teal-500 text-white hover:bg-teal-600",
    outline:
      "border border-teal-500 text-teal-600 hover:bg-teal-50",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
