function Button({
  children,
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        relative
        inline-flex
        items-center
        justify-center
        min-h-[44px]
        rounded-button
        bg-primary
        px-md
        py-[6px]
        text-base
        font-medium
        leading-8
        text-white
        transition-[background-color,box-shadow,transform]
        duration-(--motion-normal)
        ease-standard
        enabled:hover:bg-primary-hover
        enabled:hover:shadow-button
        enabled:active:bg-primary-pressed
        enabled:active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-50
        motion-reduce:transition-none
        motion-reduce:active:scale-100
        ${className}
      `}
      {...props}
    >
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[4px]
          rounded-control
          border
          border-white
        "
      />

      <span className="relative">
        {children}
      </span>
    </button>
  )
}

export default Button
