import dayjs from 'dayjs';
import { z as zod } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';


const BaseReportSchema = zod.object({
  role_id: zod
    .number({
      required_error: 'Cargo requerido',
      invalid_type_error: 'Cargo debe ser un número válido',
    })
    .min(1, { message: 'Debe seleccionar un cargo válido' }),
  
  start_date: zod
    .string({
      required_error: 'Fecha de inicio requerida',
      invalid_type_error: 'Fecha de inicio debe ser una fecha válida',
    })
    .min(1, { message: 'Fecha de inicio requerida' })
    .refine(
      (date) => {
        try {
          return dayjs(date).isValid();
        } catch {
          return false;
        }
      },
      { message: 'Fecha de inicio debe ser una fecha válida' }
    )
    .refine(
      (date) => {
        const selectedDate = dayjs(date);
        const today = dayjs();
        return selectedDate.isBefore(today) || selectedDate.isSame(today, 'day');
      },
      { message: 'La fecha de inicio no puede ser posterior a la fecha actual' }
    ),
  
  end_date: zod
    .string({
      required_error: 'Fecha de fin requerida',
      invalid_type_error: 'Fecha de fin debe ser una fecha válida',
    })
    .min(1, { message: 'Fecha de fin requerida' })
    .refine(
      (date) => {
        try {
          return dayjs(date).isValid();
        } catch {
          return false;
        }
      },
      { message: 'Fecha de fin debe ser una fecha válida' }
    )
    .refine(
      (date) => {
        const selectedDate = dayjs(date);
        const today = dayjs();
        return selectedDate.isBefore(today) || selectedDate.isSame(today, 'day');
      },
      { message: 'La fecha de fin no puede ser posterior a la fecha actual' }
    ),
}).refine(
  (data) => {
    const startDate = dayjs(data.start_date);
    const endDate = dayjs(data.end_date);
    return startDate.isBefore(endDate) || startDate.isSame(endDate, 'day');
  },
  {
    message: 'La fecha de inicio debe ser anterior o igual a la fecha de fin',
    path: ['start_date'],
  }
);

// Schema para crear reporte
export const ReportSearchSchema = BaseReportSchema;
// Esquemas Zod derivados
export const ReportSearchSchemaType = zodResolver(ReportSearchSchema);

// Tipos TypeScript para usar en los componentes
export type ReportSearchSchemaData = zod.infer<typeof ReportSearchSchema>;
