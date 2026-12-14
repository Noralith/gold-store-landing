function Container({ children, className = '' }) {
  return (
    <div
      className="
        w-full
        px-gutter-mobile
        sm:px-gutter-tablet
        lg:px-gutter-desktop
      "
    >
      <div
        className={`mx-auto w-full max-w-site ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

export default Container
