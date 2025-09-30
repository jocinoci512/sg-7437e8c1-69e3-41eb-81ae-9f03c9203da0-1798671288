import Link from "next/link";
import { Shield, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">CipherTrace</span>
            </div>
            <p className="text-slate-300 text-sm">
              Securing the crypto economy through world-class blockchain intelligence and AML compliance solutions.
            </p>
            <div className="flex space-x-4">
              <Link href="https://twitter.com/CipherTrace" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="mailto:contact@ciphertrace.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/services" className="hover:text-white transition-colors">AML Compliance</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Blockchain Forensics</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Threat Intelligence</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">De-Anonymization Tools</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/resources" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/resources" className="hover:text-white transition-colors">Security Guides</Link></li>
              <li><Link href="/help-individuals" className="hover:text-white transition-colors">Scam Recovery</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Report Fraud</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Report Scams</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="https://ic3.gov" className="hover:text-white transition-colors">IC3.gov (US)</Link></li>
              <li><Link href="https://actionfraud.police.uk" className="hover:text-white transition-colors">ActionFraud (UK)</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact CipherTrace</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-400">
            © 2024 CipherTrace. A Mastercard Company. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-slate-400 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-700 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} ciphertracers.com. All rights reserved.</p>
          <p className="text-sm mt-2">A Mastercard Company.</p>
          <div className="mt-4">
            <Link href="/admin" className="text-xs text-slate-500 hover:text-slate-400 transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
