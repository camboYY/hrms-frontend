import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, { message: "Leave type is required" }),
  maxDaysPerYear: z
    .number()
    .min(0, { message: "Max days per year must be zero or positive" }),
  carryForwardAllowed: z.boolean(),
  requiresApproval: z.boolean(),
});

export type LeaveTypeForm = z.infer<typeof schema>;

export const leaveTypeSchema = schema;
