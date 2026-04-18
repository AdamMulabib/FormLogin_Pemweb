import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../schemas/registerSchema";
import type { LoginFormData } from "../schemas/registerSchema";

import { Input } from "../components/Input";
import { PasswordInput } from "../components/PasswordInput";
import { Button } from "../components/Button";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    await new Promise((res) => setTimeout(res, 1000));
    console.log(data);
    alert("Login berhasil!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

      <Input
        label="Nama"
        name="name"
        register={register}
        error={errors.name?.message}
      />

      <PasswordInput
        label="Password"
        name="password"
        register={register}
        error={errors.password?.message}
      />

      <Button type="submit" label="Login" isLoading={isSubmitting} />

    </form>
  );
}