const Header = () => {
  return (
    <header className="
        h-[48px] w-full px-4 py-2
        sticky top-0 left-0
        flex justify-between items-center
        bg-[#121216] text-white"
    >
        <img src="/assets/logo.png" width={32} height={32} alt="" />
        <div className="
          h-full px-4
          grid place-content-center
          text-md text-gray-400
          border border-gray-400 rounded-full"
        >
          Log in
        </div>
    </header>
  )
}

export default Header