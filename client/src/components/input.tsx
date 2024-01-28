"use client";
import React from "react";
import { UseFormRegister, FieldValues, FieldError } from "react-hook-form";

interface InputProps {
  id: string;
  label: string;
  type?: string;
  disabled?: boolean;
  required?: string;
  register: UseFormRegister<FieldValues>;
  errors: FieldError;
}

export const Input: React.FC<InputProps> = ({
  id,
  label,
  type,
  disabled,
  required,
  register,
  errors,
}) => {
  return (
    <div className="w-full relative">
      <input
        autoComplete="off"
        id={id}
        disabled={disabled}
        {...register(id, { required })}
        placeholder=""
        type={type}
        className={`peer w-full p-4 pt-6 outline-none by-white font-light border-2
                    rounded-md transition disabled:opacity-70 
                    disabled:cursor-not-allowed
                    ${
                      errors[id as keyof FieldError]
                        ? "border-red-500"
                        : "border-slate-500"
                    }
                    ${
                      errors[id as keyof FieldError]
                        ? "focus:border-red-500"
                        : "focus:border-slate-500"
                    }
                    `}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
};
