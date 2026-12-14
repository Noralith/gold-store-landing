function SectionTitle({ children, className = '' }) {
  return (
    <div
      className={`
        flex
        items-center
        gap-[14px]
        ${className}
      `}
    >
      {/* Decorative Elements */}

      <span
        aria-hidden="true"
        className="relative block h-[50px] w-[39px] shrink-0"
      >
        {/* Vertical Line */}

        <span
          className="
            absolute
            left-0
            top-0
            h-full
            w-[2px]
            bg-secondary
          "
        />

        {/* Horizontal Line */}

        <span
          className="
            absolute
            left-[2px]
            top-1/2
            h-[2px]
            w-[27px]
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
            size-[20px]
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
