function Button({
  label,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  variant = 'primary',
}) {
  const baseClasses = 'btn btn-custom';
  const variantClasses = variant ? `btn-${variant}` : '';
  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`.trim();

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default Button;