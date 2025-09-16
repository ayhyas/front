import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { WaveBackground } from '@/components/auth/wave-background';
import { toast } from 'sonner';
import { motion } from "framer-motion";
import { Eye, EyeOff } from 'lucide-react';
import { signin } from '@/hooks/actions';

const signInSchema = z.object({
  email: z.string(),
  password: z.string(),
  rememberMe: z.boolean().default(false),
});

type SignInForm = z.infer<typeof signInSchema>;

interface SignInPageProps {
  onSignIn: (str : any ) => void;
}

export function SignInPage(
  { onSignIn }: SignInPageProps
) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (data: SignInForm) => {
    setIsLoading(true);

    try {
      // Simulate API call
      // await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = await signin({
        username: data.email,
        password: data.password,
      });
      // navigate('/dashboard');
      // console.log(user);
      if (user) {
        const { access } = user;
        onSignIn(access);
        navigate('/dashboard');
        toast.success('Successfully signed in');
        // console.log("User signed in");
      }else {
        // console.log("User not signed");
        toast.error('Failed to sign in');
      }

    } catch (error) {
      toast.error('Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex ">
      {/* <WaveBackground /> */}
      <motion.div
        className="w-full md:w-1/2 p-8 flex flex-col justify-center"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-md mx-auto w-full space-y-8">
          <div className="text-start">
            <h1 className="text-4xl font-bold text-primary mb-6">Smart Meter</h1>
            <h2 className="mt-2 text-2xl font-bold">Se connecter</h2>
            <p className="mt-2 text-muted-foreground">
              {/* Sign in to access your dashboard */}
              Entrez votre email et mot de passe
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label><span className='text-primary'>*</span>
              <Input
                style={{
                  borderRadius: '15px',
                  padding: '1.4rem',
                }}
                id="email"
                // type="email"
                placeholder="name@example.com"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label><span className='text-primary'>*</span>
              <div className="relative">
                <Input
                  // className='p-6 raduis-20'
                  style={{
                    borderRadius: '15px',
                    padding: '1.4rem',
                  }}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register('password')}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" {...register('rememberMe')} />
                <Label htmlFor="remember" className="text-sm">
                  Rester connecté
                </Label>
              </div>
              <Button variant="link" className="text-sm">
                Mot de passe oublié?
              </Button>
            </div>

            <Button
              style={{
                borderRadius: '15px',
                padding: '1.4rem',
              }}
              type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>
        </div>
      </motion.div>

      <div className="hidden relative md:block md:w-1/2 bg-gradient-to-br from-blue-100 via-blue-300 to-blue-500">
        <div className="h-full w-full bg-[url('/wave-side.png')] bg-cover bg-center opacity-50" />
      </div>

    </div>
  );
}