import { z } from "zod";
import { PROJECT_STATUSES } from "@/types/project";

const date = z
  .string()
  .trim()
  .optional()
  .refine((value) => !value || !Number.isNaN(Date.parse(value)), "Enter a valid date.");

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Enter a project name.").max(160),
  clientName: z.string().trim().min(2, "Enter the client name.").max(120),
  clientEmail: z.string().trim().email("Enter a valid email.").or(z.literal("")),
  company: z.string().trim().max(160).optional(),
  description: z.string().trim().min(20, "Add a clearer project brief.").max(4000),
  status: z.enum(PROJECT_STATUSES),
  progress: z.number().int().min(0).max(100),
  budget: z.string().trim().max(80).optional(),
  startDate: date,
  targetDate: date,
  leadId: z.string().cuid().optional().or(z.literal("")),
});

export const projectUpdateSchema = z.object({
  title: z.string().trim().min(2, "Add an update title.").max(160),
  body: z.string().trim().min(4, "Add a useful update.").max(3000),
  progress: z.number().int().min(0).max(100).optional(),
  isClientVisible: z.boolean().default(false),
});

export const projectStatusSchema = z.object({
  status: z.enum(PROJECT_STATUSES),
}).strict();

export type ProjectInput = z.infer<typeof projectSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;
