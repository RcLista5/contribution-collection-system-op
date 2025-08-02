import { z as zod } from 'zod';

import { schemaHelper } from 'src/components/hook-form';

export const CollectionCreateSchema = zod.object({
  // collection_id: zod.number().nullable(),
  contributor_id: zod
    .number({
      required_error: 'Aportante requerido!',
      invalid_type_error: 'Aportante inválido!',
    })
    .min(1, { message: 'Aportante requerido!' }),
  collection_date: schemaHelper.date({
    message: { required: 'Fecha de recaudo requerida!' },
  }),
  payment_type_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Tipo de pago requerido!' }),
    {
      message: 'Tipo de pago requerido!',
    }
  ),
  deposit_number: zod
    .string({
      required_error: 'El número de depósito requerido!',
      invalid_type_error: 'El número de depósito debe ser una cadena de texto',
    })
    .min(10, { message: 'El número de depósito debe tener al menos 10 caracteres' })
    .max(20, { message: 'El número de depósito no debe exceder los 20 caracteres' })
    .regex(/^[a-zA-Z0-9]+$/, {
      message: 'El número de depósito solo debe contener caracteres alfanuméricos',
    }),
  reference_crca: zod
    .string()
    .optional()
    .transform((value) => value?.replace(/_/g, ''))
    .superRefine((value, ctx) => {
      if (value?.length === 4) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Número de CCA requerido!',
        });
      } else if (value?.length !== 8 && value?.length !== 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Número de CCA inválido!',
        });
      }
    }),
  reference_cing: zod
    .string()
    .optional()
    .transform((value) => value?.replace(/_/g, ''))
    .superRefine((value, ctx) => {
      if (value?.length === 5) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Número de CING requerido!',
        });
      } else if (value?.length !== 9 && value?.length !== 0) {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: 'Número de CING inválido!',
        });
      }
    }),
  contribution_amount: schemaHelper.nullableInput(
    zod
      .number()
      .min(0.01, { message: 'Valor del aporte requerido!' })
      .refine((val) => /^\d+(\.\d{1,2})?$/.test(val.toString()), {
        message: 'Máximo dos decimales permitidos',
      }),
    {
      message: 'Valor del aporte requerido!',
    }
  ),
  contribution_type_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Tipo de aporte requerido!' }),
    {
      message: 'Tipo de aporte requerido!',
    }
  ),
  economic_activity_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Actividad económica requerida!' }),
    {
      message: 'Actividad económica requerida!',
    }
  ),
  institution_id: schemaHelper.nullableInput(
    zod.number().min(1, { message: 'Institución requerida!' }),
    {
      message: 'Institución requerida!',
    }
  ),
  role_id: schemaHelper.nullableInput(zod.number().min(1, { message: 'Cargo requerido!' }), {
    message: 'Cargo requerido!',
  }),
  bank_id: schemaHelper.nullableInput(zod.number().min(1, { message: 'Banco requerido!' }), {
    message: 'Banco requerido!',
  }),
  account_number: zod
    .string({
      required_error: '¡El número de cuenta es requerido!',
      invalid_type_error: 'El número de cuenta debe ser una cadena de texto',
    })
    .min(10, { message: 'El número de cuenta debe tener al menos 10 caracteres' })
    .max(20, { message: 'El número de cuenta no debe exceder los 20 caracteres' })
    .regex(/^[a-zA-Z0-9]+$/, {
      message: 'El número de cuenta solo debe contener caracteres alfanuméricos',
    }),
  link_deposit: zod
    .string({
      required_error: '¡El enlace del comprobante de depósito es requerido!',
      invalid_type_error: 'El enlace debe ser una cadena de texto',
    })
    .url({ message: 'El enlace de depósito debe ser una URL válida' }),
});