import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Lock, ShieldCheck, 
  Building, ChevronRight, Eye, EyeOff,
  AlertCircle, CheckCircle2, Shield
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import UserGuide from '../components/UserGuide';

const DEPARTMENTS = [
  'Computer Science', 'Electrical Engineering', 'Mechanical Engineering',
  'Civil Engineering', 'Business Administration', 'Data Science',
  'Information Technology', 'Electronics', 'Mathematics', 'Physics',
  'Chemistry', 'Administration', 'Other',
];

export default function Register() {
  const { dark } = useTheme();
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'student', department: DEPARTMENTS[0],
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => {
    setError('');
    setForm({ ...form, [key]: e.target.value });
  };

  // Professional Password Validation Logic
  const passwordStrength = useMemo(() => {
    let score = 0;
    if (form.password.length > 7) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/[0-9]/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    return score;
  }, [form.password]);

  const strengthColor = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'][passwordStrength - 1] || 'bg-slate-700/30';
  const strengthText = ['Weak', 'Fair', 'Good', 'Strong'][passwordStrength - 1] || 'Enter Password';

  const validate = () => {
    if (!form.name.trim()) return 'Legal identification name is required.';
    if (!form.email.trim()) return 'Institutional email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please provide a valid institutional email format.';
    if (passwordStrength < 3) return 'Password security threshold not met. Include uppercase, numbers, and symbols.';
    if (form.password !== form.confirmPassword) return 'Security credential mismatch. Please verify both password entries.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const err = validate();
    if (err) return setError(err);

    setLoading(true);
    try {
      const result = await register(form.name, form.email, form.password, form.role, form.department);
      if (result.success) {
        navigate('/login', { state: { registered: true } });
      } else {
        setError(result.error);
        setLoading(false);
      }
    } catch {
      setError('Identity service unreachable. Verify your network connectivity.');
      setLoading(false);
    }
  };

  // Guidelines for the Register Page
  const registerGuidelines = [
    "Use your official institutional email for automatic identity verification.",
    "Passwords must be at least 8 characters and include multiple character types for enterprise security.",
    "The department selection ensures you receive relevant activity recommendations.",
    "Your account role (Student/Admin) is finalized upon registration and requires administrative override to change."
  ];

  const registerTips = [
    "Select 'Admin' only if you have a staff-issued credential key.",
    "Double-check your Department to avoid missing out on major-specific SIL points."
  ];

  const inputClass = `w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm transition-all outline-none border ${dark
    ? 'bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-indigo-500/50 focus:bg-white/[0.08]'
    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-500 shadow-sm'
  }`;

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 relative overflow-hidden ${dark ? 'bg-[#0a0c10]' : 'bg-slate-50'}`}>
      
      {/* Structural Orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className={`absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full blur-[120px] ${dark ? 'bg-indigo-500/10' : 'bg-indigo-100'}`} />
        <div className={`absolute -bottom-20 -left-20 w-[30rem] h-[30rem] rounded-full blur-[100px] ${dark ? 'bg-purple-500/10' : 'bg-purple-100'}`} />
      </div>

      <div className="absolute top-8 right-8 z-50">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative w-full max-w-lg p-10 rounded-[2.5rem] border shadow-2xl ${dark
          ? 'bg-slate-900/40 border-white/10 backdrop-blur-3xl'
          : 'bg-white border-slate-200 backdrop-blur-xl'
        }`}
      >
        <div className="text-center mb-10">
          <motion.div className="inline-flex p-4 rounded-3xl bg-indigo-500 shadow-xl shadow-indigo-500/20 mb-6">
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black gradient-text tracking-tight mb-2 uppercase">Create Identity</h1>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Enroll in the Intelligence Ecosystem</p>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" required value={form.name} onChange={set('name')} placeholder="Legal Name" className={inputClass} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Campus Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="email" required value={form.email} onChange={set('email')} placeholder="you@campus.edu" className={inputClass} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Academic Department</label>
            <div className="relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select 
                value={form.department} 
                onChange={set('department')} 
                className={`${inputClass} appearance-none cursor-pointer`}
              >
                {DEPARTMENTS.map(d => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Security Credential</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={form.password} 
                  onChange={set('password')} 
                  placeholder="Strong password" 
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
              
              {/* Password Strength Indicator */}
              <div className="flex items-center justify-between px-1">
                <div className="flex gap-1 flex-1 max-w-[120px]">
                  {[1, 2, 3, 4].map(idx => (
                    <div 
                      key={idx} 
                      className={`h-1 flex-1 rounded-full transition-all duration-500 ${idx <= passwordStrength ? strengthColor : 'bg-slate-700/30'}`} 
                    />
                  ))}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-tighter ${passwordStrength > 2 ? 'text-emerald-500' : 'text-slate-500'}`}>
                  {strengthText}
                </span>
              </div>
            </div>

            <div className="relative">
              <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={form.confirmPassword} 
                onChange={set('confirmPassword')} 
                placeholder="Confirm Secret" 
                className={inputClass} 
              />
            </div>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-indigo-500 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-indigo-500/20 hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 mt-4"
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                Finalize Enrollment
                <ChevronRight className="w-4 h-4" />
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
          Already part of the network?{' '}
          <Link to="/login" className="text-indigo-500 hover:text-indigo-400 underline underline-offset-4 tracking-tight">
            Login
          </Link>
        </p>
      </motion.div>

      <UserGuide 
        title="Security Protocol"
        context="Registration process for the encrypted intelligence hub. Multi-factor identity validation is active."
        guidelines={registerGuidelines}
        tips={registerTips}
      />
    </div>
  );
}
