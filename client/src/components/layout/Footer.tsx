import { Link } from "wouter";
import logo from "@assets/HSM_1765151033540.png";

export default function Footer() {
  return (
    <footer className="bg-tex-oak text-tex-cream pt-16 pb-8 border-t-4 border-tex-clay">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <img 
              src={logo} 
              alt="Homestead San Marcos" 
              className="h-24 w-24 object-contain mx-auto md:mx-0 mb-4 opacity-90 grayscale brightness-200 contrast-125" 
            />
            <h2 className="font-heading-western text-2xl tracking-widest mb-2">Homestead</h2>
            <p className="font-heading-main text-lg tracking-wide text-tex-dawn">San Marcos, Texas</p>
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="font-body text-lg">Questions? Reach out.</p>
            <p className="font-heading-main text-2xl tracking-wider text-tex-water">
              John@homesteadSMTX.com
            </p>
            <p className="font-heading-main text-xl tracking-wider text-tex-water">
              830-255-8733
            </p>
          </div>
        </div>

        <div className="border-t border-tex-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-body text-tex-cream/60">
          <p>&copy; {new Date().getFullYear()} Homestead San Marcos. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/investors" className="hover:text-tex-dawn transition-colors">
              Investor Portal
            </Link>
            <span className="text-tex-cream/20">|</span>
            <span className="hover:text-tex-dawn cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
