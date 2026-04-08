import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Lock, ChevronRight, 
  Eye, EyeOff, AlertCircle, 
  Fingerprint, Zap
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import UserGuide from '../components/UserGuide';

export default function Login() {
  const { dark } = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');

    if (!email.trim()) return setError('Please provide your institutional email.');
    if (!password) return setError('Security credential cannot be empty.');

    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        navigate(result.user.role === 'admin' ? '/admin' : '/student');
      } else {
        setError(result.error);
        setLoading(false);
      }
    } catch {
      setError('Identity hub connection failed. Verify protocol connectivity.');
      setLoading(false);
    }
  };


  const loginGuidelines = [
    "Ensure you are using the institutional email provided during enrollment.",
    "Session timeout occurs after 2 hours of inactivity for enhanced security.",
    "Multiple failed attempts will trigger a temporary identity lockout.",
    "Contact the IT Registrar if you have lost access to your multi-factor credentials."
  ];

  const loginTips = [
    "Credential management: Use a secure vault for your campus passwords.",
    "Public terminal warning: Always terminate your session after use."
  ];

  const inputClass = `w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm transition-all border outline-none font-medium ${dark
    ? 'bg-slate-900/60 border-white/10 text-white placeholder-slate-600 focus:border-indigo-500/50 focus:bg-slate-900'
    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 shadow-sm'
  }`;

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${dark ? 'bg-[#0a0c10]' : 'bg-slate-50'}`}>
      
      {/* Structural Orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className={`absolute -top-20 -right-20 w-[35rem] h-[35rem] rounded-full blur-[120px] ${dark ? 'bg-indigo-500/10' : 'bg-indigo-100'}`} />
        <div className={`absolute top-1/2 left-0 w-[25rem] h-[25rem] rounded-full blur-[100px] ${dark ? 'bg-purple-500/5' : 'bg-purple-100'}`} />
      </div>

      <div className="absolute top-8 right-8 z-50">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative w-full max-w-md p-10 rounded-[2.5rem] border shadow-2xl ${dark
          ? 'bg-slate-900/40 border-white/10 backdrop-blur-3xl'
          : 'bg-white border-slate-200 backdrop-blur-xl'
        }`}
      >
        <div className="text-center mb-10">
          <motion.div className="inline-flex p-4 rounded-3xl bg-indigo-500 shadow-xl shadow-indigo-500/20 mb-6">
            <Fingerprint className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black gradient-text tracking-tight mb-2 uppercase">LOGIN</h1>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Identify Yourself to the Network</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold flex items-center gap-3"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Identity Endpoint</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="email" 
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="you@campus.edu" 
                className={inputClass} 
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security Credential</label>
              <Link to="/forgot-password" size="sm" className="text-[10px] font-bold text-indigo-500 hover:text-indigo-400 transition-colors uppercase tracking-tighter">
                Recovery Needed?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className={inputClass} 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-500 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl text-white font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 mt-4 ${
              email && password 
                ? 'bg-indigo-500 shadow-xl shadow-indigo-500/40' 
                : 'bg-slate-400 cursor-not-allowed opacity-50'
            }`}
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                LOGIN
                <Zap className="w-4 h-4 shadow-sm" />
              </>
            )}
          </motion.button>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Verify Access</span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
        </div>

        <p className="text-center text-xs font-bold text-slate-500">
          New to the intelligence network?{' '}
          <Link to="/register" className="text-indigo-500 hover:text-indigo-400 underline underline-offset-4 tracking-tight">
            Create Identity
          </Link>
        </p>

      </motion.div>

      <UserGuide 
        title="Session Guide"
        context="Identity verification portal for authorized campus personnel. Protocol 2.5 Active."
        guidelines={loginGuidelines}
        tips={loginTips}
      />
    </div>
  );
}
