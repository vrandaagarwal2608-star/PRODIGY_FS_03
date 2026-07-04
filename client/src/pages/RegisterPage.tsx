import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

export const RegisterPage: React.FC = () => {
  const { register, isRegistering } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="w-full max-w-md space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <Link to="/" className="inline-flex items-center gap-2">
            <MessageCircle className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">ChatApp</span>
          </Link>
        </motion.div>

        <AuthForm type="register" onSubmit={(data) => register(data as any)} isLoading={isRegistering} />
      </div>
    </div>
  );
};
