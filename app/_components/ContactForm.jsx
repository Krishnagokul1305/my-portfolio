"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import ButtonWithArrow from "./ButtonWithArrow";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:space-y-8">
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm lg:text-base">
          Your name <span className="text-black">*</span>
        </label>
        <input
          type="text"
          id="name"
          {...register("name", { required: "Name is required" })}
          className="w-full  bg-transparent border-0 border-b border-black/30 pb-2 placeholder-black/60 focus:outline-none text-sm lg:text-base"
        />
        {errors.name && (
          <p className="text-red-800 text-sm">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm lg:text-base">
          Your Email <span className="text-black">*</span>
        </label>
        <input
          type="email"
          id="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
          className="w-full bg-transparent border-0 border-b border-black/30 pb-2 placeholder-black/60  focus:outline-none text-sm lg:text-base"
        />
        {errors.email && (
          <p className="text-red-800 text-sm">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm lg:text-base">
          Your message
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message", { required: "Message is required" })}
          className="w-full bg-transparent border-0 border-b border-black/30 pb-2 placeholder-black/60  focus:outline-none resize-none text-sm lg:text-base"
        />
        {errors.message && (
          <p className="text-red-800 text-sm">{errors.message.message}</p>
        )}
      </div>

      <div className="pt-4 lg:pt-8">
        <ButtonWithArrow className="bg-white hover:bg-white text-black py-6">
          Submit
        </ButtonWithArrow>
      </div>
    </form>
  );
}
