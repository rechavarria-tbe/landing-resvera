import { Sparkles, CalendarCheck, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative bg-brand-dark min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background with luxury gradient overlay (Simulating a premium stock image or real photos later) */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-transparent z-10" />
                <motion.img
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1612805144412-dfa5214e21a4?q=80&w=2670&auto=format&fit=crop"
                    alt="Aesthetic treatment"
                    className="w-full h-full object-cover mix-blend-overlay"
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-brand-light space-y-8"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 backdrop-blur-sm text-brand-accent text-sm tracking-widest uppercase shadow-[0_0_15px_rgba(219,206,178,0.2)]">
                            <Sparkles size={16} />
                            Clínica de Especialidades Estéticas
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-light leading-tight drop-shadow-md">
                            Realza tu belleza <br />
                            <span className="text-brand-accent italic font-medium">con precisión médica</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-lg text-brand-light/80 font-sans max-w-lg leading-relaxed mix-blend-plus-lighter">
                            Descubre los beneficios de la <strong>Toxina Botulínica (Botox)</strong>.
                            Un tratamiento minimamente invasivo que relaja las líneas de expresión, aportando
                            juventud y frescura natural a tu rostro bajo estrictos estándares médicos.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 pt-4">
                            <div className="flex items-center gap-3 group cursor-default">
                                <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent group-hover:scale-110 group-hover:bg-brand-accent/30 transition-all duration-300 shadow-lg">
                                    <ShieldCheck size={24} />
                                </div>
                                <span className="text-sm font-light tracking-wide">Especialistas<br />Certificados</span>
                            </div>
                            <div className="flex items-center gap-3 group cursor-default">
                                <div className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent group-hover:scale-110 group-hover:bg-brand-accent/30 transition-all duration-300 shadow-lg">
                                    <CalendarCheck size={24} />
                                </div>
                                <span className="text-sm font-light tracking-wide">Resultados<br />Naturales</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Lead Generation Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        id="valoracion"
                        className="bg-brand-light p-8 lg:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-brand-accent/20 relative w-full max-w-md mx-auto lg:ml-auto"
                    >
                        {/* Decorative element */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-accent/30 rounded-full blur-2xl animate-pulse"></div>

                        <div className="relative z-10 text-brand-dark space-y-6">
                            <div className="text-center">
                                <h3 className="font-serif text-3xl mb-2 text-brand-dark">Solicita tu Valoración</h3>
                                <p className="text-sm text-brand-dark/70 uppercase tracking-widest font-semibold text-brand-accent">
                                    Totalmente Gratuita
                                </p>
                            </div>

                            <p className="text-sm text-center mb-6 text-brand-dark/80">
                                Déjanos tus datos para agendar una consulta personalizada y entender tus necesidades.
                            </p>

                            <form className="space-y-4 font-sans">
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-brand-dark/60 group-focus-within:text-brand-accent transition-colors">Nombre Completo</label>
                                    <input
                                        type="text"
                                        className="w-full bg-transparent border-b border-brand-dark/20 py-3 focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-dark/30"
                                        placeholder="Ej. María Pérez"
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-brand-dark/60 group-focus-within:text-brand-accent transition-colors">Teléfono (WhatsApp)</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-transparent border-b border-brand-dark/20 py-3 focus:outline-none focus:border-brand-accent transition-colors placeholder:text-brand-dark/30"
                                        placeholder="55 0000 0000"
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-brand-dark/60 group-focus-within:text-brand-accent transition-colors">Motivo de Consulta Principal</label>
                                    <select className="w-full bg-transparent border-b border-brand-dark/20 py-3 focus:outline-none focus:border-brand-accent transition-colors text-brand-dark/80 appearance-none cursor-pointer">
                                        <option>Líneas de expresión (Arrugas)</option>
                                        <option>Sudoración excesiva (Hiperhidrosis)</option>
                                        <option>Bruxismo (Tensión mandibular)</option>
                                        <option>Sonrisa Gingival</option>
                                        <option>Otro / Necesito asesoría</option>
                                    </select>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="button"
                                    className="w-full btn-primary mt-8 gap-2 shadow-[0_10px_20px_rgba(219,206,178,0.2)]"
                                >
                                    Agendar Ahora
                                    <CalendarCheck size={18} />
                                </motion.button>
                                <p className="text-xs text-center text-brand-dark/50 mt-4">
                                    Al agendar aceptas nuestra política de privacidad.
                                </p>
                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
