import { z } from "zod";

export const projectBriefSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Enter a valid work email address."),
  company: z.string().trim().min(2, "Please enter your company or team name."),
  service: z.string().min(1, "Choose the type of help you need."),
  budget: z.string().min(1, "Choose a comfortable investment range."),
  timeline: z.string().min(1, "Choose an estimated timeline."),
  message: z
    .string()
    .trim()
    .min(20, "Please share a little more about the outcome you want.")
    .max(1200, "Keep your note under 1,200 characters."),
  website: z.string().max(0).optional(),
});

export type ProjectBriefInput = z.infer<typeof projectBriefSchema>;
