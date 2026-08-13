import { Link } from 'react-router-dom'
import { Mail, ArrowRight } from 'lucide-react'
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Footer() {
  const year = new Date().getFullYear()
  
  return (
    <footer className="bg-primary-deep border-t border-black/5 dark:border-white/5 pt-24 pb-8 relative overflow-hidden">
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center font-heading font-bold text-lg">
                DF
              </div>
              <div>
                <div className="font-heading font-bold text-xl text-secondary">De Facto</div>
                <div className="font-body text-[10px] text-accent tracking-[0.15em] uppercase font-bold">NEC Advance Track</div>
              </div>
            </div>
            <p className="font-body text-sm text-secondary-mute leading-relaxed max-w-sm mb-8">
              De Facto is the official entrepreneurship club of Jamia Millia Islamia, participating in the NEC Advance Track by E-Cell IIT Bombay. Our flagship event Eureka is held in association with CIE Jamia.
            </p>
            
            <div className="flex gap-4">
              {[
                { icon: FaInstagram, href: 'https://www.instagram.com/defacto_nec/' },
                { icon: FaLinkedin, href: '#' },
                { icon: FaTwitter, href: '#' },
                { icon: Mail, href: 'mailto:defacto.jmi@gmail.com' }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-secondary-mute hover:bg-accent hover:text-primary hover:border-accent transition-all">
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-body text-[10px] text-accent font-bold tracking-[0.15em] uppercase mb-6">Quick Links</h4>
            <div className="flex flex-col gap-4">
              <Link to="/" className="font-body text-sm text-secondary-mute hover:text-secondary transition-colors w-fit">About</Link>
              <Link to="/eureka" className="font-body text-sm text-secondary-mute hover:text-secondary transition-colors w-fit">Eureka</Link>
            </div>
          </div>

          {/* Official Partners */}
          <div className="md:col-span-4">
            <h4 className="font-body text-[10px] text-accent font-bold tracking-[0.15em] uppercase mb-6">Official Partners</h4>
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span className="font-body text-sm text-secondary-mute">E-Cell IIT Bombay</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="font-body text-sm text-secondary-mute">CIE Jamia Millia Islamia</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="font-body text-sm text-secondary-mute">NEC Advance Track</span>
              </div>
            </div>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-900 hover:bg-blue-800 border border-blue-800 rounded-lg text-secondary-deep dark:text-white text-sm font-bold transition-all">
              Register Now <ArrowRight size={14} />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-black/5 dark:border-white/5">
          <p className="font-body text-xs text-secondary-mute text-center md:text-left">
            © {year} De Facto — Jamia Millia Islamia. All rights reserved.
          </p>
          <p className="font-body text-xs text-secondary-mute text-center md:text-right">
            Part of <a href="https://www.ecell.in/nec/" target="_blank" rel="noreferrer" className="text-accent hover:underline">NEC 2025</a> by E-Cell IIT Bombay
          </p>
        </div>
      </div>
    </footer>
  )
}
