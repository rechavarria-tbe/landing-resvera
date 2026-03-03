import { MapPin, Phone, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brand-dark border-t border-brand-accent/20 text-brand-light/80 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    <div className="space-y-4">
                        <h3 className="font-serif text-3xl text-brand-accent uppercase tracking-widest mb-6">Resvera</h3>
                        <p className="font-sans text-sm leading-relaxed max-w-sm">
                            Tu Skin Care Clinic & SPA de lujo en CDMX. Especializados en el cuidado de tu piel mediante alta tecnología y una experiencia hiper-personalizada.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-serif text-xl text-brand-light mb-6">Contacto</h4>
                        <div className="flex gap-4 items-start font-sans text-sm">
                            <MapPin className="w-5 h-5 shrink-0 text-brand-accent" />
                            <p>
                                Av. Ejército Nacional Mexicano 843-B, <br />
                                Granada, Miguel Hidalgo, <br />
                                11520 Ciudad de México, CDMX
                            </p>
                        </div>
                        <div className="flex gap-4 items-center font-sans text-sm mt-4">
                            <Phone className="w-5 h-5 shrink-0 text-brand-accent" />
                            <p>55 5555 5555</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-serif text-xl text-brand-light mb-6">Síguenos</h4>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-brand-accent transition-colors">
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-brand-accent transition-colors">
                                <Facebook className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-brand-light/10 text-center font-sans text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} Resvera Clinic. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-brand-accent underline underline-offset-4">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-brand-accent underline underline-offset-4">Términos y Condiciones</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
