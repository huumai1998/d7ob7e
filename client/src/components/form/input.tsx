"use client";
import React from "react";
import { UseFormRegister, FieldValues, FieldErrors } from "react-hook-form";

interface InputProps {
  id: string;
  label: string;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors;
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
        className={`peer w-full p-4 pt-6 outline-none bg-white font-light border-2
                    rounded-md transition disabled:opacity-70 
                    disabled:cursor-not-allowed
                    ${errors[id] ? "border-red-500" : "border-slate-500"}
                    ${
                      errors[id]
                        ? "focus:border-red-500"
                        : "focus:border-slate-500"
                    }
                    `}
      />
      <label
        htmlFor={id}
        className={`absolute cursor-text text-sm duration-150
       transform -translate-y-5 top-6 z-10 origin-[0] left-4
       peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
       peer-focus:scale-75 peer-focus:-translate-y-5
       ${errors[id] ? "text-rose-500" : "text-slate-400"}`}
      >
        {label}
      </label>
    </div>
  );
};
