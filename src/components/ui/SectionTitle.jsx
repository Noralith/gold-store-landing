function SectionTitle({ children, className = '' }) {
  return (
    <div
      className={`
        flex
        items-center
        gap-3.5
        ${className}
      `}
    >
      {/* Decorative Elements */}

      <span
        aria-hidden="true"
        className="relative block h-12.5 w-9.75 shrink-0"
      >
        {/* Vertical Line */}

        <span
          className="
            absolute
            left-0
            top-0
            h-full
           w-0.5
            bg-secondary
          "
        />

        {/* Horizontal Line */}

        <span
          className="
            absolute
            left-0.5
            top-1/2
            h-0.5
            w-6.75
            -translate-y-1/2
            bg-secondary
          "
        />

        {/* Circle */}

        <span
          className="
            absolute
            right-0
            top-1/2
            size-5
            -translate-y-1/2
            rounded-full
            bg-secondary
          "
        />
      </span>

      {/* Section Heading */}

      <h2
        className="
          text-right
          text-lg
          font-bold
          leading-9
          text-heading
          sm:text-xl
        "
      >
        {children}
      </h2>
    </div>
  )
}

export default SectionTitle
