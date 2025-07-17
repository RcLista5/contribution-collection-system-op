import { z as zod } from 'zod';
import { parseISO, differenceInYears } from 'date-fns';

export const UserCreateSchema = zod.object({
  email: zod.string().email('Email inválido'),
  password: zod.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  dni: zod.string().min(1, 'Cédula inválida'),
  names: zod.string().min(1, 'Nombres requeridos'),
  last_names: zod.string().min(1, 'Apellidos requeridos'),
  phone_number: zod.string().optional(),
  country: zod.string().optional(),
  state: zod.string().optional(),
  city: zod.string().optional(),
  address: zod.string().optional(),
  user_type_id: zod.number({
    invalid_type_error: 'Tipo de usuario requerido',
    required_error: 'Tipo de usuario requerido',
  }),
  gender: zod.enum(['F', 'M']),
  birth_date: zod
    .string()
    .nonempty('Fecha de nacimiento requerida!')
    .refine((value) => differenceInYears(new Date(), parseISO(value)) >= 18, {
      message: 'Debe ser mayor de edad (mínimo 18 años)',
    }),
  is_active: zod.boolean(),
});

export const UserEditSchema = zod.object({
  dni: zod.string().min(1, 'Cédula inválida'),
  names: zod.string().min(1, 'Nombres requeridos'),
  last_names: zod.string().min(1, 'Apellidos requeridos'),
  phone_number: zod.string().optional(),
  country: zod.union([zod.string(), zod.number()]).optional(),
  state: zod.string().optional(),
  city: zod.string().optional(),
  address: zod.string().optional(),
  user_type_id: zod.number({
    invalid_type_error: 'Tipo de usuario requerido',
    required_error: 'Tipo de usuario requerido',
  }),
  gender: zod.enum(['F', 'M']),
  birth_date: zod
    .string()
    .nonempty('Fecha de nacimiento requerida!')
    .refine((value) => differenceInYears(new Date(), parseISO(value)) >= 18, {
      message: 'Debe ser mayor de edad (mínimo 18 años)',
    }),
  is_active: zod.boolean().default(false),
});
