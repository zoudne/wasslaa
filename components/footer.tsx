import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#7B2553] text-white py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center gap-6">
          <Image src="/images/white-logo.png" alt="وصلة ميديا" width={150} height={60} />
          <p className="typo-3 max-w-md text-center text-white/80">مو كل تصوير يبيع.. تصويرنا يسوّق</p>
          <div className="typo-4 flex flex-col items-center gap-4 text-white/60 md:flex-row md:gap-6">
            <a href="tel:+96550958003" className="hover:text-white transition-colors">
              +96550958003
            </a>
            <span className="hidden md:inline">|</span>
            <a href="mailto:info@waaslaa.com" className="hover:text-white transition-colors break-all">
              info@waaslaa.com
            </a>
            <span className="hidden md:inline">|</span>
            <a
              href="https://instagram.com/waaslaamedia"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              @waaslaamedia
            </a>
          </div>
          {/* </CHANGE> */}
          <p className="typo-4 mt-4 text-center text-white/40">© 2025 وصلة ميديا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
