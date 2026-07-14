import { useState, useRef, useEffect } from "react";
  import { motion, AnimatePresence } from "framer-motion";
  import { X, Eye, EyeOff, Loader2 } from "lucide-react";
  import { useAuth } from "@/contexts/AuthContext";
  import { useToast } from "@/hooks/use-toast";

  export default function AuthModal() {
    const { authModal, closeAuthModal, login, signup, isLoading, openAuthModal } = useAuth();
    const { toast } = useToast();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const emailRef    = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    // Sync browser-autofilled values into React state on modal open.
    // Browsers (Safari/Chrome) fill the DOM before React's onChange fires.
    useEffect(() => {
      if (emailRef.current?.value)    setEmail(emailRef.current.value);
      if (passwordRef.current?.value) setPassword(passwordRef.current.value);
    }, []);

    if (!authModal) return null;

    const isLogin = authModal === "login";

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      const emailVal    = (emailRef.current?.value    ?? email).trim();
      const passwordVal =  passwordRef.current?.value ?? password;

      if (!emailVal || !passwordVal) {
        setError("Please fill in all fields.");
        return;
      }

      if (!isLogin && passwordVal !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (!isLogin && !fullName) {
        setError("Please enter your full name.");
        return;
      }

      try {
        if (isLogin) {
          await login(emailVal, passwordVal);
        } else {
          await signup(fullName, emailVal, passwordVal);
        }
        closeAuthModal();
        toast({
          title: `Welcome to Amara Beauty, ${isLogin ? emailVal.split("@")[0] : fullName}! ✨`,
          description: "You have successfully signed in.",
        });
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setFullName("");
      } catch (err) {
        setError("An error occurred during authentication.");
      }
    };

    const toggleMode = () => {
      setError("");
      openAuthModal(isLogin ? "signup" : "login");
    };

    const inputClass =
      "w-full border border-neutral-300 bg-white px-4 py-4 text-base text-neutral-900 " +
      "placeholder:text-neutral-400 outline-none transition " +
      "focus:border-[#C8A45D] focus:ring-1 focus:ring-[#C8A45D]";

    const inputStyle: React.CSSProperties = {
      color: "#111111",
      backgroundColor: "#ffffff",
    };

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          data-testid="modal-auth-backdrop"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md bg-card border border-primary/30 p-8 shadow-2xl"
            data-testid={`card-auth-${authModal}`}
          >
            <button
              onClick={closeAuthModal}
              className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
              data-testid="button-close-auth"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-foreground mb-2">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">
                {isLogin ? "Sign in to your account" : "Join Amara Beauty"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-auth">
              {error && (
                <div
                  className="text-destructive text-sm text-center font-medium bg-destructive/10 py-2 border border-destructive/20"
                  data-testid="text-auth-error"
                >
                  {error}
                </div>
              )}

              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                    className={inputClass}
                    style={inputStyle}
                    placeholder="Amara Queen"
                    data-testid="input-fullname"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Email Address
                </label>
                <input
                  type="email"
                  ref={emailRef}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className={inputClass}
                  style={inputStyle}
                  placeholder="queen@amarabeauty.com"
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    ref={passwordRef}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className={inputClass + " pr-12"}
                    style={inputStyle}
                    placeholder="••••••••"
                    data-testid="input-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700 transition-colors"
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    Confirm Password
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    className={inputClass}
                    style={inputStyle}
                    placeholder="••••••••"
                    data-testid="input-confirm-password"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-primary-foreground h-12 flex items-center justify-center uppercase tracking-widest text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 mt-4"
                data-testid="button-submit-auth"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : isLogin ? (
                  "Sign In"
                ) : (
                  "Create Account"
                )}
              </button>

              <div className="text-center pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-primary hover:underline uppercase tracking-widest text-[10px] font-bold"
                    data-testid="link-toggle-auth-mode"
                  >
                    {isLogin ? "Create Account" : "Sign In"}
                  </button>
                </p>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }
  