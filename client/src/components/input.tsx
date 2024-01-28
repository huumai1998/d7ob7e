"use client";
import React from "react";
import { UseFormRegister, FieldValues, FieldError } from "react-hook-form";

interface InputProps {
  id: string;
  label: string;
  type?: string;
  disabled?: string;
  required?: string;
  register: UseFormRegister<FieldValues>;
  error: FieldError;
}

export const Input: React.FC<InputProps> = ({
  id,
  label,
  type,
  disabled,
  required,
  register,
  error,
}) => {
  return <div>input</div>;
};
