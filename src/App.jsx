import { motion } from "framer-motion";

function App() {
  const skills = [
    "Linux & Shell Scripting",
    "SQL & PostgreSQL",
    "Git & GitHub",
    "Splunk",
    "Jenkins",
    "DevOps & DataOps",
  ];

  return (
    <div className="min-h-screen relative overflow-hidden text-white font-sans bg-black">

      {/* 🔮 ANIMATED NEON BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black animate-gradient" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[160px] animate-pulse" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[160px] animate-pulse delay-1000" />

      {/* CONTENT */}
      <div className="relative z-10">

        {/* ================= HERO ================= */}
        <section className="flex flex-col items-center justify-center text-center py-32 px-6">
          
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="
              text-5xl md:text-6xl font-extrabold
              text-cyan-400
              drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]
            "
          >
            Kishore Nair
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 text-xl text-gray-300"
          >
            DevOps & Software Support Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-2 text-gray-400"
          >
            5.5+ Years Experience | TCS
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-6 max-w-xl text-gray-400"
          >
            Helping businesses keep systems stable, fast, and secure.
          </motion.p>
        </section>

        {/* ================= SKILLS ================= */}
        <section className="py-28 px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-3xl font-semibold text-cyan-400 mb-16"
          >
            Core Skillset
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}
                className="
                  bg-black/60 backdrop-blur-md
                  p-6 rounded-xl text-center
                  border border-cyan-500/20
                  hover:border-cyan-400
                  shadow-lg
                  hover:shadow-cyan-500/40
                  transition-all duration-300
                "
              >
                <p className="text-lg font-medium">{skill}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>

      {/* 🔧 LOCAL ANIMATION STYLE */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
