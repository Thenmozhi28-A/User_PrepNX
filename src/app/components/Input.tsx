import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  register?: UseFormRegisterReturn;
  showPasswordToggle?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, register, type, showPasswordToggle, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';
    const inputType = isPassword && showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

    return (
      <div className="w-full">
        <label htmlFor={props.id || props.name} className="block text-sm font-medium text-[#374151] mb-2">
          {label}
        </label>
        <div className="relative">
          <input
            autoComplete="one-time-code"
            {...props}
            {...register}
            ref={(e) => {
              if (register) register.ref(e);
              if (typeof ref === 'function') ref(e);
              else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = e;
            }}
            type={inputType}
            className={`w-full px-4 py-3 rounded-lg border ${error ? 'border-red-500' : 'border-[#E5E7EB]'
              } text-[#1F2937] placeholder:text-[#9CA3AF] placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-[#2463EB] focus:border-transparent hover:bg-[#F9FAFB] transition-all autofill:shadow-[0_0_0_30px_white_inset] autofill:text-fill-[#1F2937] ${className}`}
          />
          {isPassword && showPasswordToggle && (
            <button
              type="button"
              title={showPassword ? "Hide Password" : "Show Password"}
              className="absolute top-1/2 right-3 transform -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] focus:outline-none transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
