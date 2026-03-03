import Link from "next/link";

export default function Footer() {
    return (
        <footer id="footer-contact" className="bg-black text-gray-400">

            {/* Top Section */}
            <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-4 gap-12">

                {/* Brand */}
                <div>
                    <h3 className="text-white text-xl font-semibold">
                        Inside Law Service
                    </h3>
                    <p className="mt-6 text-gray-500 leading-relaxed">
                        Corporate registration and compliance solutions
                        designed for startups, SMEs and growing enterprises
                        across India.
                    </p>
                </div>

                {/* Services */}
                <div>
                    <h4 className="text-white font-semibold mb-6">
                        Services
                    </h4>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/services" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                Company Registration
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                GST & Tax Compliance
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                ROC & Annual Filings
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                Accounting & Bookkeeping
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                NRI & Foreign Setup
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h4 className="text-white font-semibold mb-6">
                        Company
                    </h4>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/about" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link href="/privacy" className="hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                                Privacy Policy
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-white font-semibold mb-6">
                        Contact
                    </h4>
                    <p className="text-gray-500">
                        Email: info@insidelawservice.com
                    </p>
                    <p className="mt-4 text-gray-500">
                        Phone: +91 00000 00000
                    </p>
                    <p className="mt-4 text-gray-500">
                        PAN India Service | CA • CS • Legal Experts
                    </p>
                </div>

            </div>

            {/* Bottom Strip */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-8 py-6 text-sm text-gray-500 text-center">
                    © {new Date().getFullYear()} Inside Law Service. All rights reserved.
                </div>
            </div>
        </footer>
    );
}