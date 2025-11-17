import { motion } from 'framer-motion';
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi2';
import { useInView } from '../../hooks/useInView';
import { corePrograms } from '../../data/rarevocPrograms';

export default function Programs() {
  const { ref, inView: isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="programs" className="py-20 bg-theme-primary relative overflow-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-theme-primary"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-theme-primary mb-4">
            Two <span className="gradient-text">Game-Changer</span> Programs
          </h2>
          <p className="text-xl text-theme-tertiary max-w-3xl mx-auto">
            Choose career clarity, complete transformation, or both
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="space-y-20 max-w-7xl mx-auto">
          {corePrograms.map((program, programIndex) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: programIndex * 0.3 }}
              className="relative"
            >
              {/* Program Card */}
              <div className="bg-primary-yellow/5 backdrop-blur-sm border border-primary-yellow/20 rounded-3xl p-8 md:p-12 hover:border-primary-yellow/40 transition-all duration-300">
                {/* Program Header */}
                <div className="mb-8">
                  <div className="inline-block px-4 py-2 bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-full mb-4">
                    <span className="text-primary-yellow font-semibold">
                      {program.programCode === 'PATH_FINDING' ? 'Program 1' : 'Program 2'}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-theme-primary mb-3">
                    {program.name}
                  </h3>
                  <p className="text-xl text-theme-secondary mb-2">
                    {program.subtitle}
                  </p>
                  <p className="text-lg text-theme-tertiary mb-4">
                    {program.tagline}
                  </p>
                  <div className="flex flex-wrap gap-4 items-center">
                    <span className="text-primary-yellow font-semibold">
                      {program.duration}
                    </span>
                    <span className="text-theme-tertiary">|</span>
                    <span className="text-theme-secondary">
                      {program.targetAudience}
                    </span>
                  </div>
                </div>

                {/* Program Content */}
                <div className="space-y-8">
                  {/* Outcome */}
                  <div className="bg-theme-secondary backdrop-blur-sm border border-primary-yellow/20 rounded-2xl p-6">
                    <p className="text-theme-primary text-lg font-semibold mb-2">
                      What You Get:
                    </p>
                    <p className="text-theme-secondary text-lg">
                      {program.outcome}
                    </p>
                  </div>

                  {/* Path-Finding: 5 Steps with concise descriptions */}
                  {program.phases && (
                    <div>
                      <h4 className="text-2xl font-bold text-theme-primary mb-6">
                        5-Step Transformation Process
                      </h4>
                      <div className="space-y-4">
                        {program.phases.map((phase, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                            className="bg-theme-secondary backdrop-blur-sm border border-theme-primary rounded-xl p-6 hover:border-primary-yellow/40 transition-all duration-300"
                          >
                            <div className="flex gap-4">
                              <div className="flex-shrink-0 w-10 h-10 bg-primary-yellow/20 rounded-full flex items-center justify-center">
                                <span className="text-primary-yellow font-bold">
                                  {phase.step}
                                </span>
                              </div>
                              <div className="flex-1">
                                <h5 className="text-theme-primary font-bold text-lg mb-2">
                                  {phase.phase}
                                </h5>
                                <p className="text-theme-secondary text-sm">
                                  {phase.description}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Transformational: 10 Areas with concise descriptions */}
                  {program.transformationAreas && (
                    <div>
                      <h4 className="text-2xl font-bold text-theme-primary mb-6">
                        10 Complete Transformation Areas
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {program.transformationAreas.map((area, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                            className="bg-theme-secondary backdrop-blur-sm border border-primary-yellow/20 rounded-xl p-5 hover:border-primary-yellow/40 transition-all duration-300"
                          >
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-8 h-8 bg-primary-yellow/20 rounded-full flex items-center justify-center">
                                <span className="text-primary-yellow font-bold text-sm">
                                  {area.area}
                                </span>
                              </div>
                              <h5 className="text-theme-primary font-bold text-sm">
                                {area.title}
                              </h5>
                            </div>
                            <p className="text-theme-tertiary text-xs">
                              {area.focus}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Parallel Skill Workout */}
                      {program.parallelSkillWorkout && (
                        <div className="mt-8 bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-6">
                          <h5 className="text-xl font-bold text-primary-yellow mb-3">
                            {program.parallelSkillWorkout.title}
                          </h5>
                          <p className="text-theme-secondary">
                            {program.parallelSkillWorkout.description}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Final Transformation */}
                  {(program.outcomes || program.finalTransformation) && (
                    <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-6">
                      <h5 className="text-xl font-bold text-primary-yellow mb-4">
                        Your Transformation
                      </h5>
                      <div className="grid md:grid-cols-2 gap-3">
                        {(program.outcomes || program.finalTransformation).map((item, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <HiCheckCircle className="text-primary-yellow w-5 h-5 flex-shrink-0" />
                            <span className="text-theme-primary font-medium text-sm">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <div className="mt-8 text-center">
                  <button className="px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-yellow/90 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50 inline-flex items-center gap-2">
                    Enroll in {program.title}
                    <HiArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-theme-primary mb-4">
              Not Sure Which Program is Right for You?
            </h3>
            <p className="text-theme-secondary text-lg mb-6">
              Book a free discovery call. We will help you choose the perfect path.
            </p>
            <button className="px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-yellow/90 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50">
              Book Free Discovery Call
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
