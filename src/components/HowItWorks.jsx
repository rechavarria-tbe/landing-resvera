import { CalendarHeart, Syringe, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
    const steps = [
        {
            icon: <CalendarHeart className="w-8 h-8 text-brand-dark" />,
            title: "1. Valoración Sin Costo",
            description: "Agendas tu cita y analizamos la estructura muscular de tu rostro y tus objetivos estéticos para crear un plan 100% personalizado.",
        },
        {
            icon: <Syringe className="w-8 h-8 text-brand-dark" />,
            title: "2. Tratamiento Profesional",
            description: "Aplicamos la toxina botulínica con microinyecciones. El procedimiento dura solo 15-20 minutos y es prácticamente indoloro.",
        },
        {
            icon: <Sparkles className="w-8 h-8 text-brand-dark" />,
            title: "3. Seguimiento y Resultados",
            description: "Los resultados definitivos se aprecian a los 10-14 días. Incluimos una cita de revisión gratuita para asegurar que quedes completamente satisfecho.",
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className="py-24 bg-brand-light relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="space-y-8"
                    >
                        <motion.span variants={itemVariants} className="text-brand-accent tracking-widest uppercase text-sm font-semibold mb-4 block">
                            Tu Experiencia Resvera
                        </motion.span>
                        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif">Un proceso enfocado en tu bienestar integral</motion.h2>
                        <motion.p variants={itemVariants} className="font-sans text-brand-dark/70 text-lg leading-relaxed">
                            Entendemos que la estética médica debe ser un proceso de confianza.
                            Por eso, nuestro protocolo prioriza la evaluación detallada antes de cualquier
                            intervención para garantizar resultados naturales y seguros.
                        </motion.p>

                        <div className="space-y-8 mt-12">
                            {steps.map((step, index) => (
                                <motion.div variants={itemVariants} key={index} className="flex gap-6 group">
                                    <div className="shrink-0 w-16 h-16 bg-brand-accent/20 rounded-2xl flex items-center justify-center group-hover:bg-brand-accent/40 group-hover:scale-105 transition-all duration-300">
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif mb-2">{step.title}</h3>
                                        <p className="font-sans text-brand-dark/70 text-sm leading-relaxed max-w-md">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 bg-brand-accent/30 rounded-3xl transform translate-x-4 -translate-y-4"
                        />
                        <motion.img
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop"
                            alt="Médico en consulta"
                            className="rounded-3xl relative z-10 w-full h-auto object-cover shadow-2xl aspect-[4/5]"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
