import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} /* Custom easeOutQuint for luxury feel */
            className="fixed top-0 w-full bg-brand-dark/95 backdrop-blur-md z-50 border-b border-brand-accent/20"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        {/* Si tienes el SVG u otra imagen, reemplazaría este texto */}
                        <span className="font-serif text-3xl text-brand-accent tracking-widest uppercase">
                            Resvera
                        </span>
                    </div>

                    {/* CTA */}
                    <div className="hidden sm:flex">
                        <a
                            href="#valoracion"
                            className="btn-outline text-sm px-6 py-2 flex gap-2 items-center"
                        >
                            Agendar Valoración
                            <Phone size={16} />
                        </a>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
