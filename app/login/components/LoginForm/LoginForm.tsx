"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
    username: z.string().min(6, {
    message: "El usuario debe contener al menos 6 caracteres.",
  }).max(50),
  password: z.string().min(6, {
    message: "La contraseña debe contener al menos 6 caracteres.",
  }).max(50),
})

import useAuth from '../../../../hooks/useAuth';

const LoginForm = () => {

    const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const { authenticate, loading, error } = useAuth();

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values.username, values.password);
    authenticate(values.username, values.password);
  }

  if (loading) {
    return <div>Cargando...</div>;
  } 

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  } 

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Usuario</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="cursor-pointer">Ingresar</Button>
      </form>
    </Form>
  )
}

export default LoginForm
