export default function Footer() {
  return (
    <footer className="mt-24 bg-[#243556] text-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid md:grid-cols-3 gap-12">

          <div>
            <h2 className="text-4xl font-light tracking-wide">
              Lino-select
            </h2>

            <p className="mt-4 text-sm text-[#F8F6F2]/70">
              毎日に、少しだけ特別な美容時間を。
            </p>
          </div>

          <div>
            <h3 className="text-[#B89B5E] font-semibold mb-6">
              MENU
            </h3>

            <div className="space-y-3 text-[#F8F6F2]/80">
              <p>Beauty</p>
              <p>Journal</p>
              <p>About</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="text-[#B89B5E] font-semibold mb-6">
              CONCEPT
            </h3>

            <p className="leading-8 text-[#F8F6F2]/80">
              美しさは、自分を大切にすることから。
              <br />
              大切な人へ。
              <br />
              大切な自分へ。
            </p>
          </div>

        </div>

        <div className="border-t border-white/15 mt-16 pt-8 text-sm text-[#F8F6F2]/60">
          © 2026 Lino-select All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}