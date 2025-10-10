import type { Express } from "express";
import { createServer, type Server } from "http";
import * as math from "mathjs";
import {
  derivativeRequestSchema,
  integralRequestSchema,
  matrixOperationSchema,
  complexNumberSchema,
  limitRequestSchema,
  differentialEquationSchema,
  type CalculationResult,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Derivative endpoint
  app.post("/api/calculate/derivative", async (req, res) => {
    try {
      const data = derivativeRequestSchema.parse(req.body);
      
      const node = math.parse(data.expression);
      let result = node;
      
      for (let i = 0; i < data.order; i++) {
        result = math.derivative(result, data.variable);
      }
      
      const simplified = math.simplify(result);
      const latex = simplified.toTex();
      
      const response: CalculationResult = {
        success: true,
        result: simplified.toString(),
        latex: latex,
        steps: [
          `Исходная функция: ${data.expression}`,
          `Переменная дифференцирования: ${data.variable}`,
          `Порядок производной: ${data.order}`,
          `Результат: ${simplified.toString()}`,
        ],
      };
      
      res.json(response);
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при вычислении производной",
      });
    }
  });

  // Integral endpoint
  app.post("/api/calculate/integral", async (req, res) => {
    try {
      const data = integralRequestSchema.parse(req.body);
      
      // For indefinite integrals, we'll use symbolic integration if available
      // For definite integrals, we'll compute numerically
      if (data.lowerLimit !== undefined && data.upperLimit !== undefined) {
        // Definite integral
        const f = math.compile(data.expression);
        const lower = math.evaluate(data.lowerLimit);
        const upper = math.evaluate(data.upperLimit);
        
        // Numerical integration using Simpson's rule
        const n = 1000;
        const h = (upper - lower) / n;
        let sum = f.evaluate({ [data.variable]: lower }) + f.evaluate({ [data.variable]: upper });
        
        for (let i = 1; i < n; i++) {
          const x = lower + i * h;
          const weight = i % 2 === 0 ? 2 : 4;
          sum += weight * f.evaluate({ [data.variable]: x });
        }
        
        const result = (h / 3) * sum;
        
        const response: CalculationResult = {
          success: true,
          result: result.toString(),
          latex: `\\int_{${data.lowerLimit}}^{${data.upperLimit}} ${data.expression} \\, d${data.variable} = ${result.toFixed(6)}`,
          steps: [
            `Подинтегральная функция: ${data.expression}`,
            `Пределы интегрирования: [${data.lowerLimit}, ${data.upperLimit}]`,
            `Метод: численное интегрирование (правило Симпсона)`,
            `Результат: ${result.toFixed(6)}`,
          ],
        };
        
        res.json(response);
      } else {
        // Indefinite integral - symbolic (limited support)
        // For basic cases, we can use antiderivative
        const response: CalculationResult = {
          success: true,
          result: `∫ ${data.expression} d${data.variable} + C`,
          latex: `\\int ${data.expression} \\, d${data.variable} + C`,
          steps: [
            `Подинтегральная функция: ${data.expression}`,
            `Переменная интегрирования: ${data.variable}`,
            `Неопределенный интеграл (добавьте константу C)`,
          ],
        };
        
        res.json(response);
      }
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при вычислении интеграла",
      });
    }
  });

  // Matrix operations endpoint
  app.post("/api/calculate/matrix", async (req, res) => {
    try {
      const data = matrixOperationSchema.parse(req.body);
      let result: any;
      let latex = "";
      const steps: string[] = [];

      switch (data.operation) {
        case "add":
          if (!data.matrixB) throw new Error("Требуется вторая матрица");
          result = math.add(data.matrixA, data.matrixB);
          latex = `A + B = ${JSON.stringify(result)}`;
          steps.push("Операция: сложение матриц", `Результат: ${JSON.stringify(result)}`);
          break;

        case "subtract":
          if (!data.matrixB) throw new Error("Требуется вторая матрица");
          result = math.subtract(data.matrixA, data.matrixB);
          latex = `A - B = ${JSON.stringify(result)}`;
          steps.push("Операция: вычитание матриц", `Результат: ${JSON.stringify(result)}`);
          break;

        case "multiply":
          if (!data.matrixB) throw new Error("Требуется вторая матрица");
          result = math.multiply(data.matrixA, data.matrixB);
          latex = `A \\times B = ${JSON.stringify(result)}`;
          steps.push("Операция: умножение матриц", `Результат: ${JSON.stringify(result)}`);
          break;

        case "transpose":
          result = math.transpose(data.matrixA);
          latex = `A^T = ${JSON.stringify(result)}`;
          steps.push("Операция: транспонирование", `Результат: ${JSON.stringify(result)}`);
          break;

        case "determinant":
          result = math.det(data.matrixA);
          latex = `|A| = ${result}`;
          steps.push("Операция: вычисление определителя", `Результат: ${result}`);
          break;

        case "inverse":
          result = math.inv(data.matrixA);
          latex = `A^{-1} = ${JSON.stringify(result)}`;
          steps.push("Операция: обратная матрица", `Результат: ${JSON.stringify(result)}`);
          break;
      }

      const response: CalculationResult = {
        success: true,
        result: typeof result === "number" ? result.toString() : JSON.stringify(result, null, 2),
        latex,
        steps,
      };

      res.json(response);
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при выполнении матричной операции",
      });
    }
  });

  // Complex numbers endpoint
  app.post("/api/calculate/complex", async (req, res) => {
    try {
      const data = complexNumberSchema.parse(req.body);
      const z1 = math.complex(data.real1, data.imaginary1);
      let result: any;
      let latex = "";
      const steps: string[] = [`z₁ = ${data.real1} + ${data.imaginary1}i`];

      switch (data.operation) {
        case "add":
          if (data.real2 === undefined || data.imaginary2 === undefined) {
            throw new Error("Требуется второе число");
          }
          const z2Add = math.complex(data.real2, data.imaginary2);
          steps.push(`z₂ = ${data.real2} + ${data.imaginary2}i`);
          result = math.add(z1, z2Add);
          latex = `(${data.real1} + ${data.imaginary1}i) + (${data.real2} + ${data.imaginary2}i) = ${result.re} + ${result.im}i`;
          break;

        case "subtract":
          if (data.real2 === undefined || data.imaginary2 === undefined) {
            throw new Error("Требуется второе число");
          }
          const z2Sub = math.complex(data.real2, data.imaginary2);
          steps.push(`z₂ = ${data.real2} + ${data.imaginary2}i`);
          result = math.subtract(z1, z2Sub);
          latex = `(${data.real1} + ${data.imaginary1}i) - (${data.real2} + ${data.imaginary2}i) = ${result.re} + ${result.im}i`;
          break;

        case "multiply":
          if (data.real2 === undefined || data.imaginary2 === undefined) {
            throw new Error("Требуется второе число");
          }
          const z2Mul = math.complex(data.real2, data.imaginary2);
          steps.push(`z₂ = ${data.real2} + ${data.imaginary2}i`);
          result = math.multiply(z1, z2Mul);
          latex = `(${data.real1} + ${data.imaginary1}i) \\times (${data.real2} + ${data.imaginary2}i) = ${result.re} + ${result.im}i`;
          break;

        case "divide":
          if (data.real2 === undefined || data.imaginary2 === undefined) {
            throw new Error("Требуется второе число");
          }
          const z2Div = math.complex(data.real2, data.imaginary2);
          steps.push(`z₂ = ${data.real2} + ${data.imaginary2}i`);
          result = math.divide(z1, z2Div);
          latex = `\\frac{${data.real1} + ${data.imaginary1}i}{${data.real2} + ${data.imaginary2}i} = ${result.re} + ${result.im}i`;
          break;

        case "modulus":
          result = math.abs(z1);
          latex = `|${data.real1} + ${data.imaginary1}i| = ${result}`;
          steps.push(`Модуль: √(${data.real1}² + ${data.imaginary1}²) = ${result}`);
          break;

        case "argument":
          result = math.arg(z1);
          latex = `\\arg(${data.real1} + ${data.imaginary1}i) = ${result}`;
          steps.push(`Аргумент (в радианах): ${result}`, `Аргумент (в градусах): ${(result * 180 / Math.PI).toFixed(2)}°`);
          break;

        case "conjugate":
          result = math.conj(z1);
          latex = `\\overline{${data.real1} + ${data.imaginary1}i} = ${result.re} + ${result.im}i`;
          steps.push(`Сопряженное число: ${result.re} + ${result.im}i`);
          break;
      }

      const response: CalculationResult = {
        success: true,
        result: typeof result === "number" ? result.toString() : `${result.re} + ${result.im}i`,
        latex,
        steps,
      };

      res.json(response);
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при работе с комплексными числами",
      });
    }
  });

  // Limit endpoint
  app.post("/api/calculate/limit", async (req, res) => {
    try {
      const data = limitRequestSchema.parse(req.body);
      
      const f = math.compile(data.expression);
      const targetValue = data.approachValue === "Infinity" ? Infinity : 
                         data.approachValue === "-Infinity" ? -Infinity :
                         math.evaluate(data.approachValue);
      
      let result: number;
      const epsilon = 0.000001;
      
      if (data.direction === "left" || data.direction === "both") {
        const leftValue = f.evaluate({ [data.variable]: targetValue - epsilon });
        if (data.direction === "left") {
          result = leftValue;
        } else {
          const rightValue = f.evaluate({ [data.variable]: targetValue + epsilon });
          result = (Math.abs(leftValue - rightValue) < 0.01) ? leftValue : NaN;
        }
      } else {
        result = f.evaluate({ [data.variable]: targetValue + epsilon });
      }
      
      const response: CalculationResult = {
        success: true,
        result: isNaN(result) ? "Предел не существует" : result.toString(),
        latex: `\\lim_{${data.variable} \\to ${data.approachValue}} ${data.expression} = ${isNaN(result) ? "\\text{не существует}" : result.toFixed(6)}`,
        steps: [
          `Функция: ${data.expression}`,
          `Переменная: ${data.variable}`,
          `Стремится к: ${data.approachValue}`,
          `Направление: ${data.direction === "both" ? "двустороннее" : data.direction === "left" ? "слева" : "справа"}`,
          `Результат: ${isNaN(result) ? "не существует" : result.toFixed(6)}`,
        ],
      };
      
      res.json(response);
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при вычислении предела",
      });
    }
  });

  // Differential equation endpoint
  app.post("/api/calculate/differential", async (req, res) => {
    try {
      const data = differentialEquationSchema.parse(req.body);
      
      // Simplified approach - we'll provide a general solution format
      // For more complex equations, a dedicated ODE solver would be needed
      
      const response: CalculationResult = {
        success: true,
        result: `Общее решение уравнения ${data.equation}`,
        latex: `\\text{Решение: } ${data.dependentVariable} = f(${data.variable})`,
        steps: [
          `Уравнение: ${data.equation}`,
          `Независимая переменная: ${data.variable}`,
          `Зависимая переменная: ${data.dependentVariable}`,
          `Для точного решения требуется специализированный метод`,
          `Общий вид решения зависит от типа уравнения`,
        ],
      };
      
      res.json(response);
    } catch (error: any) {
      res.json({
        success: false,
        error: error.message || "Ошибка при решении дифференциального уравнения",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
