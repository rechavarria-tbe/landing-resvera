import { Activity, Smile, Fingerprint, Zap } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
    {
        icon: <Smile className="w-8 h-8 text-brand-dark" />,
        title: "Líneas de Expresión",
        description: "Atenúa arrugas en frente, entrecejo y patas de gallo, previniendo marcas permanentes con un resultado natural.",
    },
    {
        icon: <Zap className="w-8 h-8 text-brand-dark" />,
        title: "Bruxismo",
        description: "Alivia la tensión mandibular, reduce el dolor de cabeza asociado y afina el contorno inferior del rostro.",
    },
    {
        icon: <Activity className="w-8 h-8 text-brand-dark" />,
        title: "Hiperhidrosis",
        description: "Controla efectivamente la sudoración excesiva en axilas, manos y pies, mejorando tu comodidad diaria.",
    },
    {
        icon: <Fingerprint className="w-8 h-8 text-brand-dark" />,
        title: "Sonrisa Gingival",
        description: "Corrige la exposición excesiva de las encías al sonreír, logrando una sonrisa más armónica y estética.",
    }
];

export default function Benefits() {
    return (
        <section className="py-24 bg-brand-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="text-brand-accent tracking-widest uppercase text-sm font-semibold mb-4 block">
                        Ciencia & Estética
                    </span>
                    <h2 className="text-4xl md:text-5xl mb-6">Más allá de la belleza</h2>
                    <p className="font-sans text-brand-dark/70 text-lg">
                        La toxina botulínica no solo es el tratamiento preventivo por excelencia para el envejecimiento facial;
                        también es una herramienta médica comprobada para mejorar significativamente tu calidad de vida.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-brand-accent/30 hover:shadow-[0_20px_40px_-15px_rgba(219,206,178,0.4)] hover:-translate-y-2 transition-all duration-300 group cursor-default"
                        >
                            <div className="w-16 h-16 bg-brand-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-accent/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-serif mb-3 text-brand-dark">{benefit.title}</h3>
                            <p className="font-sans text-sm leading-relaxed text-brand-dark/70">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
