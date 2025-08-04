import { z as zod } from 'zod';
import { parseISO, differenceInYears } from 'date-fns';

import { schemaHelper } from 'src/components/hook-form';

import { isValidEcuadorianID } from './utils';

const BaseUserSchema = zod.object({
  dni: zod
    .string({
      required_error: 'Cédula del usuario requerido!',
      invalid_type_error: ' Cédula del usuario debe ser una cadena de texto',
    })
    .min(1, { message: 'Cédula del usuario requerido!' })
    .regex(/^\d{10}$/, {
      message: 'El Cédula del usuario debe tener exactamente 10 dígitos numéricos',
    })
    .refine(isValidEcuadorianID, {
      message: 'Cédula inválida',
    }),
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
});

const withEcuadorValidation = (schema: zod.ZodTypeAny) =>
  schema.superRefine((values, ctx) => {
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

export const UserCreateSchema = withEcuadorValidation(
  BaseUserSchema.extend({
    email: zod.string().email('Email inválido'),
    password: zod.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  })
);

export const UserEditSchema = withEcuadorValidation(BaseUserSchema.extend({}));

export const UserAccountSchema = withEcuadorValidation(
  BaseUserSchema.extend({
    avatarFile: schemaHelper.file({ message: 'Foto requerida!' }),
  })
);
