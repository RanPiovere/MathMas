import { z } from "zod";

export const calculationTypes = [
  "derivative",
  "integral",
  "matrix",
  "complex",
  "limit",
  "differential"
] as const;

export type CalculationType = typeof calculationTypes[number];

export const derivativeRequestSchema = z.object({
  expression: z.string().min(1, "Выражение обязательно"),
  variable: z.string().default("x"),
  order: z.number().int().min(1).max(10).default(1),
});

export const integralRequestSchema = z.object({
  expression: z.string().min(1, "Выражение обязательно"),
  variable: z.string().default("x"),
  lowerLimit: z.string().optional(),
  upperLimit: z.string().optional(),
});

export const matrixOperationSchema = z.object({
  operation: z.enum(["add", "subtract", "multiply", "transpose", "determinant", "inverse"]),
  matrixA: z.array(z.array(z.number())).min(1),
  matrixB: z.array(z.array(z.number())).optional(),
});

export const complexNumberSchema = z.object({
  operation: z.enum(["add", "subtract", "multiply", "divide", "modulus", "argument", "conjugate"]),
  real1: z.number(),
  imaginary1: z.number(),
  real2: z.number().optional(),
  imaginary2: z.number().optional(),
});

export const limitRequestSchema = z.object({
  expression: z.string().min(1, "Выражение обязательно"),
  variable: z.string().default("x"),
  approachValue: z.string(),
  direction: z.enum(["both", "left", "right"]).default("both"),
});

export const differentialEquationSchema = z.object({
  equation: z.string().min(1, "Уравнение обязательно"),
  variable: z.string().default("x"),
  dependentVariable: z.string().default("y"),
});

export type DerivativeRequest = z.infer<typeof derivativeRequestSchema>;
export type IntegralRequest = z.infer<typeof integralRequestSchema>;
export type MatrixOperation = z.infer<typeof matrixOperationSchema>;
export type ComplexNumberOperation = z.infer<typeof complexNumberSchema>;
export type LimitRequest = z.infer<typeof limitRequestSchema>;
export type DifferentialEquation = z.infer<typeof differentialEquationSchema>;

export interface CalculationResult {
  success: boolean;
  result?: string;
  latex?: string;
  steps?: string[];
  error?: string;
}
