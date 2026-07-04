import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Users, Zap, Shield } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold">ChatApp</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Real-time chat for{' '}
            <span className="text-primary">modern teams</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with your team in real-time. Share messages, files, and collaborate seamlessly with our powerful chat platform.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Link
              to="/register"
              className="px-8 py-3 text-lg font-medium bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
            >
              Start chatting
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 text-lg font-medium border rounded-xl hover:bg-secondary transition-colors"
            >
              Sign in
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: Zap, title: 'Real-time', description: 'Instant messaging with live updates and typing indicators' },
            { icon: Users, title: 'Team Rooms', description: 'Create and join rooms for organized team communication' },
            { icon: Shield, title: 'Secure', description: 'End-to-end encryption and secure authentication' },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-card rounded-2xl border space-y-4"
            >
              <feature.icon className="w-10 h-10 text-primary" />
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
