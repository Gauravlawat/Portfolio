"use client";

import { motion } from 'framer-motion';
import { GlassCard, AnimatedSection, GradientText } from '../ui/AnimatedComponents';
import { Award } from 'lucide-react';
import Tilt from 'react-parallax-tilt';

const Achievements = () => {
  const achievements = [
    {
      description: "Achieved a top 1% rank among 1,000,000 students in JEE Mains 2022.",
      icon: "🏆"
    }
  ];

  return (
    <AnimatedSection id="achievements" className="py-24 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 via-transparent to-accent-purple/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <GradientText>Achievements</GradientText>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            My accomplishments and recognitions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} transitionSpeed={2000}>
                <GlassCard className="group hover:border-accent-cyan/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <p className="text-text-secondary text-lg">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Achievements;
