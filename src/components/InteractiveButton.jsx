/** Trigger tactile ripple animation on click and delegate optional onClick handler. */
export function triggerRipple(event) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const circle = document.createElement("span");
  const diameter = Math.max(rect.width, rect.height);
  circle.style.width = `${diameter}px`;
  circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - diameter / 2}px`;
  circle.style.top = `${event.clientY - rect.top - diameter / 2}px`;
  circle.classList.add("btn-ripple-circle");
  const prev = target.querySelector(".btn-ripple-circle");
  if (prev) prev.remove();
  target.appendChild(circle);
}

export default function InteractiveButton({
  href,
  children,
  className = "",
  onClick,
  type = "button",
  ...rest
}) {
  const handleClick = (e) => {
    triggerRipple(e);
    if (onClick) onClick(e);
  };

  if (href) {
    return (
      <a href={href} onClick={handleClick} className={`btn-interactive ${className}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={handleClick} className={`btn-interactive ${className}`} {...rest}>
      {children}
    </button>
  );
}
