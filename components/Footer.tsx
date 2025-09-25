import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#214E9C] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo + About */}
        <div>
          <h2 className="text-lg font-bold">OLA-OWOKOYA FOUNDATION</h2>
          <p className="mt-3 text-sm text-gray-200">
            Empowering dreams through education and skills development since
            2015. Our mission is to provide opportunities for talented
            individuals facing financial challenges.
          </p>
          <div className="flex gap-4 mt-4">
            <Link href="#" className="bg-[#527FFF] p-2 rounded-lg hover:bg-blue-600">
              <span className="sr-only">Telegram</span>📨
            </Link>
            <Link href="#" className="bg-[#527FFF] p-2 rounded-lg hover:bg-blue-600">
              <span className="sr-only">Twitter</span>🐦
            </Link>
            <Link href="#" className="bg-[#527FFF] p-2 rounded-lg hover:bg-blue-600">
              <span className="sr-only">LinkedIn</span>💼
            </Link>
            <Link href="#" className="bg-[#527FFF] p-2 rounded-lg hover:bg-blue-600">
              <span className="sr-only">WhatsApp</span>💬
            </Link>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-base font-semibold mb-3">Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/programs">Our Programs</Link></li>
            <li><Link href="/apply">Apply Now</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h3 className="text-base font-semibold mb-3">Programs</h3>
          <ul className="space-y-2 text-sm">
            <li>Undergraduate Scholarships</li>
            <li>Postgraduate Grants</li>
            <li>Vocational Training</li>
            <li>Entrepreneurship Support</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-base font-semibold mb-3">
            Subscribe to our newsletter
          </h3>
          <p className="text-sm text-gray-200 mb-3">
            Get updates on programs, events, and success stories.
          </p>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded-md text-black text-sm outline-none bg-white"
            />
            <button className="bg-[#527FFF] px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Divider + Copyright */}
      <div className="border-t border-gray-500 mt-8">
        <p className="text-center text-sm text-gray-300 py-4">
          © {new Date().getFullYear()} Ola-Owokoya Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
