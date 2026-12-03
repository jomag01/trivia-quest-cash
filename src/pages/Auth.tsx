import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Mail, Lock, User, Globe, Eye, EyeOff, Chrome } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { CURRENCIES, getCurrencyFromCountry, detectUserCountry, type CurrencyCode } from "@/lib/currencies";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import FlyingBees from "@/components/ai/FlyingBees";
import { getReferralCodeFromCookie, markConversion, parseAndTrackFromUrl } from "@/lib/cookieTracking";

const Auth = () => {
  const navigate = useNavigate();
  const rawNext = new URLSearchParams(window.location.search).get("next");
  const nextPath = rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : null;
  const { user } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetMethod, setResetMethod] = useState<'email' | 'phone'>('email');
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSettingPhonePassword, setIsSettingPhonePassword] = useState(false);
  const [phoneNewPassword, setPhoneNewPassword] = useState("");
  const [phoneConfirmPassword, setPhoneConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState<string>("PH");
  const [currency, setCurrency] = useState<CurrencyCode>("PHP");
  const [detectingCountry, setDetectingCountry] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [accountType, setAccountType] = useState<string>("buyer");

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${nextPath ?? "/dashboard"}`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });
      
      if (error) throw error;
    } catch (error: any) {
      toast.error(error.message || "Failed to sign in with Google");
      setGoogleLoading(false);
    }
  };

  useEffect(() => {
    if (user && !isForgotPassword) {
      if (nextPath) window.location.href = nextPath; else navigate("/dashboard");
    }
  }, [user, navigate, nextPath, isForgotPassword]);

  useEffect(() => {
    // Parse and track referral from URL on mount
    parseAndTrackFromUrl();
    
    // Check for referral code in URL first
    const urlParams = new URLSearchParams(window.location.search);
    const refCode = urlParams.get('ref');
    
    if (refCode) {
      setReferralCode(refCode);
      setIsLogin(false); // Switch to signup mode
    } else {
      // If no URL param, check cookies for referral
      const loadReferralFromCookie = async () => {
        const cookieRefCode = await getReferralCodeFromCookie();
        if (cookieRefCode && !referralCode) {
          setReferralCode(cookieRefCode);
          setIsLogin(false); // Switch to signup mode
        }
      };
      loadReferralFromCookie();
    }
  }, []);

  useEffect(() => {
    const detectLocation = async () => {
      setDetectingCountry(true);
      const detectedCountry = await detectUserCountry();
      setCountry(detectedCountry);
      const detectedCurrency = getCurrencyFromCountry(detectedCountry);
      setCurrency(detectedCurrency);
      setDetectingCountry(false);
    };
    
    if (!isLogin) {
      detectLocation();
    }
  }, [isLogin]);

  const validatePhoneNumber = (phone: string): boolean => {
    // E.164 format: +[country code][number]
    const e164Regex = /^\+[1-9]\d{1,14}$/;
    return e164Regex.test(phone);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phone = e.target.value;
    setPhoneNumber(phone);
    
    if (phone && !validatePhoneNumber(phone)) {
      setPhoneError('Invalid format. Use E.164 format (e.g., +639123456789)');
    } else {
      setPhoneError('');
    }
  };

  const isPhoneValid = phoneNumber === '' || validatePhoneNumber(phoneNumber);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (resetMethod === 'email') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

        if (error) throw error;
        
        toast.success("Password reset email sent! Check your inbox.");
        setIsForgotPassword(false);
        setIsLogin(true);
      } else {
        // Validate phone number format
        if (!validatePhoneNumber(phoneNumber)) {
          toast.error("Invalid phone format. Use E.164 format (e.g., +639123456789)");
          setLoading(false);
          return;
        }

        // Send OTP to phone number
        const { error } = await supabase.auth.signInWithOtp({
          phone: phoneNumber,
        });

        if (error) throw error;
        
        toast.success("Verification code sent to your phone!");
        setIsVerifying(true);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to send reset code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!validatePhoneNumber(phoneNumber)) {
        toast.error("Invalid phone format. Use E.164 format (e.g., +639123456789)");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.auth.verifyOtp({
        phone: phoneNumber,
        token: verificationCode,
        type: 'sms'
      });

      if (error) throw error;
      if (!data.session) throw new Error("Phone verification did not create a reset session. Please request a new code.");
      
      setIsVerifying(false);
      setIsSettingPhonePassword(true);
      toast.success("Phone verified. Choose a new password.");
    } catch (error: any) {
      toast.error(error.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const handlePhonePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNewPassword.length < 6) {
      toast.error("Your password must be at least 6 characters.");
      return;
    }
    if (phoneNewPassword !== phoneConfirmPassword) {
      toast.error("The passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: phoneNewPassword });
      if (error) throw error;

      toast.success("Your password has been updated.");
      setIsSettingPhonePassword(false);
      setIsForgotPassword(false);
      setIsLogin(true);
      setPhoneNewPassword("");
      setPhoneConfirmPassword("");
    } catch (error: any) {
      toast.error(error.message || "Unable to update your password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError(false);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        toast.success("Welcome back!");
        if (nextPath) window.location.href = nextPath; else navigate("/dashboard");
      } else {
        // Check terms acceptance
        if (!acceptedTerms) {
          toast.error("You must accept the Privacy Policy and Terms of Service to sign up.");
          setLoading(false);
          return;
        }
        
        // Validate referral code - REQUIRED
        const normalizedCode = referralCode.trim().toUpperCase();
        if (!normalizedCode) {
          toast.error("Referral code is required to create an account.");
          setLoading(false);
          return;
        }
        
        const { data: validateData, error: validateError } = await supabase.functions.invoke('validate-referral', {
          body: { referralCode: normalizedCode }
        });

        if (validateError || !validateData?.valid) {
          toast.error(validateData?.error || "Invalid referral code. Please check and try again.");
          setLoading(false);
          return;
        }

        // Prepare user metadata with referral_code for the trigger
        const userData: any = {
          full_name: fullName,
          country: country,
          currency: currency,
          currency_symbol: CURRENCIES[currency].symbol,
          referral_code: normalizedCode || undefined,
          account_type: accountType
        };

        const { error, data: signUpData } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}${nextPath ?? "/"}`,
            data: userData,
          },
        });

        if (error) throw error;
        
        // Mark conversion for affiliate tracking
        await markConversion('referral', 'signup');
        await markConversion('affiliate', 'signup');
        
        toast.success("Account created! You can now login.");
        setIsLogin(true);
      }
    } catch (error: any) {
      if (isLogin && (error.message.includes("Invalid login credentials") || error.message.includes("Invalid"))) {
        setLoginError(true);
        toast.error("Incorrect email or password");
      } else {
        toast.error(error.message || "An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden beehive-bg">
      {/* Animated Honeycomb Background */}
      <div className="absolute inset-0 honeycomb-pattern opacity-40" />
      
      {/* Flying Bees Animation */}
      <FlyingBees />
      
      <Card className="w-full max-w-md p-8 relative z-10 bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/95 dark:from-amber-950/95 dark:via-orange-950/90 dark:to-yellow-950/95 backdrop-blur-xl border-2 border-amber-500/30 shadow-2xl shadow-amber-500/20">
        <div className="text-center mb-8">
          {/* Animated Bee Icon */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-5xl animate-bounce" style={{ animationDelay: '0.1s' }}>🐝</span>
            <span className="text-4xl animate-float">🍯</span>
            <span className="text-5xl animate-bounce" style={{ animationDelay: '0.3s' }}>🐝</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent mb-2">
            {isForgotPassword ? "Reset Password" : isLogin ? "Welcome to AIhives" : "Join the Hive"}
          </h1>
          <p className="text-muted-foreground">
            {isForgotPassword 
              ? "Enter your email to receive reset instructions" 
              : isLogin 
                ? "🐝 Login to AIhives" 
                : "🍯 Create your account and start earning honey"}
          </p>
        </div>

        {isForgotPassword ? (
          isSettingPhonePassword ? (
            <form onSubmit={handlePhonePasswordReset} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phoneNewPassword">New password</Label>
                <Input
                  id="phoneNewPassword"
                  type="password"
                  value={phoneNewPassword}
                  onChange={(e) => setPhoneNewPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  placeholder="At least 6 characters"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneConfirmPassword">Confirm new password</Label>
                <Input
                  id="phoneConfirmPassword"
                  type="password"
                  value={phoneConfirmPassword}
                  onChange={(e) => setPhoneConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  placeholder="Enter the password again"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Updating..." : "Set New Password"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={loading}
                onClick={async () => {
                  await supabase.auth.signOut();
                  setIsSettingPhonePassword(false);
                  setIsForgotPassword(false);
                  setIsVerifying(false);
                  setIsLogin(true);
                }}
              >
                Cancel
              </Button>
            </form>
          ) : isVerifying ? (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verificationCode">Verification Code</Label>
                <Input
                  id="verificationCode"
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  required
                  placeholder="Enter 6-digit code"
                  maxLength={6}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Verifying..." : "Verify Code"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsVerifying(false);
                    setIsForgotPassword(false);
                    setIsLogin(true);
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <Label>Reset Method</Label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setResetMethod('email')}
                    className={`flex-1 p-2 rounded border ${
                      resetMethod === 'email' 
                        ? 'border-primary bg-primary/10 text-primary' 
                        : 'border-border'
                    }`}
                  >
                    <Mail className="w-4 h-4 mx-auto mb-1" />
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetMethod('phone')}
                    className={`flex-1 p-2 rounded border ${
                      resetMethod === 'phone' 
                        ? 'border-primary bg-primary/10 text-primary' 
                        : 'border-border'
                    }`}
                  >
                    <User className="w-4 h-4 mx-auto mb-1" />
                    Phone
                  </button>
                </div>
              </div>

              {resetMethod === 'email' ? (
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    required
                    placeholder="+639123456789"
                    className={phoneError ? "border-destructive" : ""}
                  />
                  {phoneError && (
                    <p className="text-xs text-destructive">{phoneError}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Include country code (e.g., +63 for Philippines)
                  </p>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading || (resetMethod === 'phone' && !isPhoneValid)}
              >
                {loading ? "Sending..." : resetMethod === 'email' ? "Send Reset Link" : "Send Code"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(false);
                    setIsLogin(true);
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country" className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Country
                </Label>
                <Select value={country} onValueChange={(value) => {
                  setCountry(value);
                  const newCurrency = getCurrencyFromCountry(value);
                  setCurrency(newCurrency);
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64 bg-background z-50">
                    <SelectItem value="PH">Philippines</SelectItem>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="GB">United Kingdom</SelectItem>
                    <SelectItem value="AU">Australia</SelectItem>
                    <SelectItem value="CA">Canada</SelectItem>
                    <SelectItem value="JP">Japan</SelectItem>
                    <SelectItem value="CN">China</SelectItem>
                    <SelectItem value="IN">India</SelectItem>
                    <SelectItem value="SG">Singapore</SelectItem>
                    <SelectItem value="MY">Malaysia</SelectItem>
                    <SelectItem value="TH">Thailand</SelectItem>
                    <SelectItem value="ID">Indonesia</SelectItem>
                    <SelectItem value="VN">Vietnam</SelectItem>
                    <SelectItem value="KR">South Korea</SelectItem>
                    <SelectItem value="HK">Hong Kong</SelectItem>
                    <SelectItem value="NZ">New Zealand</SelectItem>
                    <SelectItem value="MX">Mexico</SelectItem>
                    <SelectItem value="BR">Brazil</SelectItem>
                    <SelectItem value="ZA">South Africa</SelectItem>
                    <SelectItem value="DE">Germany</SelectItem>
                    <SelectItem value="FR">France</SelectItem>
                    <SelectItem value="IT">Italy</SelectItem>
                    <SelectItem value="ES">Spain</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select value={currency} onValueChange={(value) => setCurrency(value as CurrencyCode)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64 bg-background z-50">
                    {Object.entries(CURRENCIES).map(([code, data]) => (
                      <SelectItem key={code} value={code}>
                        {data.symbol} {data.name} ({code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {detectingCountry && (
                  <p className="text-xs text-muted-foreground">Detecting your location...</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountType" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Account Type
                </Label>
                <Select value={accountType} onValueChange={setAccountType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent className="bg-background z-50">
                    <SelectItem value="buyer">Buyer (Shop & Purchase)</SelectItem>
                    <SelectItem value="seller">Seller (Sell Products)</SelectItem>
                    <SelectItem value="affiliate">Affiliate (Earn Commissions)</SelectItem>
                    <SelectItem value="rider">Rider (Delivery Partner)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {accountType === 'rider' 
                    ? "You'll be registered as a delivery rider for both courier and food delivery"
                    : accountType === 'seller'
                    ? "You can list and sell your products on the marketplace"
                    : accountType === 'affiliate'
                    ? "Earn commissions by referring customers and sellers"
                    : "Browse and purchase products from our marketplace"}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="referralCode" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Referral Code <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="referralCode"
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                  placeholder="Enter referrer's code"
                  maxLength={50}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  A valid referral code is required to create an account
                </p>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                minLength={6}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className="flex items-start space-x-2">
              <Checkbox 
                id="terms" 
                checked={acceptedTerms}
                onCheckedChange={(checked) => setAcceptedTerms(checked === true)}
              />
              <label 
                htmlFor="terms" 
                className="text-sm text-muted-foreground leading-tight cursor-pointer"
              >
                I agree to the{" "}
                <Link to="/privacy-policy" className="text-primary hover:underline" target="_blank">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/terms-of-service" className="text-primary hover:underline" target="_blank">
                  Terms of Service
                </Link>
              </label>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0 shadow-lg shadow-amber-500/25" 
            disabled={loading || (!isLogin && !acceptedTerms)}
          >
            {loading ? "Please wait..." : isLogin ? "🐝 Login to AIhives" : "🍯 Join the Hive"}
          </Button>

          {isLogin && (
            <>
              <div className="relative my-4">
                <Separator />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
                  or
                </span>
              </div>
              
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2 border-amber-500/30 hover:border-amber-500 hover:bg-amber-500/10"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
              >
                <Chrome className="w-4 h-4" />
                {googleLoading ? "Connecting..." : "🐝 Sign in with Google"}
              </Button>
            </>
          )}

          {isLogin && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(true);
                  setLoginError(false);
                }}
                className={`text-sm transition-colors ${
                  loginError 
                    ? "text-primary font-semibold hover:underline animate-pulse" 
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {loginError ? "Reset your password here" : "Forgot password?"}
              </button>
            </div>
          )}
        </form>
        )}

        {!isForgotPassword && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Auth;
