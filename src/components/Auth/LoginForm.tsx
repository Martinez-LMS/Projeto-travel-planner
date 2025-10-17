import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Mail, Lock, MapPin } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Erro ao fazer login',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header */}
        <div className="login-header">
          <div className="logo">
            <MapPin />
          </div>
          <h2 className="login-title">
            Bem-vindo de volta!
          </h2>
          <p className="login-subtitle">
            Entre na sua conta para continuar planejando suas viagens
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <div className="input-group">
              <Mail className="input-icon" />
              <input
                {...register('email')}
                type="email"
                className="form-input"
                placeholder="seu@email.com"
              />
            </div>
            {errors.email && (
              <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Senha
            </label>
            <div className="input-group">
              <Lock className="input-icon" />
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Sua senha"
              />
              <button
                type="button"
                className="input-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Error Message */}
          {errors.root && (
            <div className="error-message">
              <p>{errors.root.message}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <h3>Credenciais de Demo:</h3>
            <p>
              <strong>Email:</strong> joao@example.com<br />
              <strong>Senha:</strong> 123456
            </p>
          </div>

          {/* Sign Up Link */}
          <div className="text-center" style={{ marginTop: '1.5rem' }}>
            <p className="text-sm text-gray-600">
              Não tem uma conta?{' '}
              <Link to="/register" className="link">
                Criar conta
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
