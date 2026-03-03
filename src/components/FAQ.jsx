import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
    {
        question: "¿Perderé la expresión natural de mi rostro?",
        answer: "No. Cuando el tratamiento es realizado por médicos especialistas, como en Resvera, la dosis y los puntos de aplicación se personalizan para mantener la expresión natural de tu rostro, simplemente atenuando las marcas de contracción constante."
    },
    {
        question: "¿A qué edad es recomendable empezar?",
        answer: "No hay una edad específica, depende de la actividad muscular de cada paciente. Sin embargo, su uso preventivo a partir de los 25 a 30 años se ha vuelto el estándar de oro para evitar que las líneas dinámicas se conviertan en arrugas profundas estáticas."
    },
    {
        question: "¿Cuánto tiempo duran los efectos?",
        answer: "El efecto de la toxina botulínica tiene una duración promedio de 4 a 6 meses. Este tiempo puede variar ligeramente dependiendo del metabolismo de cada paciente y la fuerza del músculo tratado."
    },
    {
        question: "¿Es seguro el tratamiento?",
        answer: "Totalmente seguro. Es uno de los procedimientos médicos más estudiados a nivel mundial. Utilizamos exclusivamente marcas de grado médico aprobadas por autoridades sanitarias para garantizar tu bienestar y los mejores resultados."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <section className="py-24 bg-brand-dark text-brand-light relative overflow-hidden">
            {/* Ambient luxury glow */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-brand-accent tracking-widest uppercase text-sm font-semibold mb-4 block drop-shadow-sm">
                        Claridad y Confianza
                    </span>
                    <h2 className="text-4xl md:text-5xl drop-shadow-md">Preguntas Frecuentes</h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="space-y-4"
                >
                    {faqs.map((faq, index) => (
                        <motion.div
                            variants={itemVariants}
                            key={index}
                            className={`border border-brand-accent/20 rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? "bg-brand-accent/10 shadow-[0_10px_30px_rgba(219,206,178,0.05)]" : "bg-transparent hover:bg-brand-accent/5"
                                }`}
                        >
                            <button
                                className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none"
                                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                            >
                                <span className={`font-serif text-xl md:text-2xl pr-8 transition-colors duration-300 ${openIndex === index ? "text-brand-accent" : "text-brand-light"}`}>{faq.question}</span>
                                <ChevronDown
                                    className={`w-6 h-6 text-brand-accent transition-transform duration-300 shrink-0 ${openIndex === index ? "rotate-180" : "rotate-0"
                                        }`}
                                />
                            </button>

                            <div
                                className={`px-6 font-sans text-brand-light/70 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="leading-relaxed">{faq.answer}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
