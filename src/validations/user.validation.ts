import { z as zod } from 'zod';
import { parseISO, differenceInYears } from 'date-fns';

export const UserCreateSchema = zod
  .object({
    email: zod.string().email('Email inválido'),
    password: zod.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    dni: zod.string().min(1, 'Cédula inválida'),
    names: zod.string().min(1, 'Nombres requeridos'),
    last_names: zod.string().min(1, 'Apellidos requeridos'),
    phone_number: zod.string().optional(),
    country_id: zod.number().optional(),
    province_id: zod.number().optional(),
    county_id: zod.number().optional(),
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
  })
  .superRefine((values, ctx) => {
    const isEcuador = values.country_id === 61;

    if (isEcuador) {
      if (!values.province_id || values.province_id === 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          path: ['province_id'],
          message: 'Provincia requerida para Ecuador',
        });
      }

      if (!values.county_id || values.county_id === 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          path: ['county_id'],
          message: 'Cantón requerido para Ecuador',
        });
      }
    }
  });

export const UserEditSchema = zod
  .object({
    dni: zod.string().min(1, 'Cédula inválida'),
    names: zod.string().min(1, 'Nombres requeridos'),
    last_names: zod.string().min(1, 'Apellidos requeridos'),
    phone_number: zod.string().optional(),
    country_id: zod.number().optional(),
    province_id: zod.number().optional(),
    county_id: zod.number().optional(),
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
  })
  .superRefine((values, ctx) => {
    const isEcuador = values.country_id === 61;

    if (isEcuador) {
      if (!values.province_id || values.province_id === 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          path: ['province_id'],
          message: 'Provincia requerida para Ecuador',
        });
      }

      if (!values.county_id || values.county_id === 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          path: ['county_id'],
          message: 'Cantón requerido para Ecuador',
        });
      }
    }
  });
