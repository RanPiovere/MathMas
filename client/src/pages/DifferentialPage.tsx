import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { differentialEquationSchema, type DifferentialEquation, type CalculationResult } from "@shared/schema";
import { apiRequestJson } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ResultCard } from "@/components/ResultCard";
import { Calculator, Info } from "lucide-react";

export default function DifferentialPage() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<DifferentialEquation>({
    resolver: zodResolver(differentialEquationSchema),
    defaultValues: {
      equation: "",
      variable: "x",
      dependentVariable: "y",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: DifferentialEquation) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/differential", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = (data: DifferentialEquation) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Дифференциальные уравнения</h1>
        <p className="text-muted-foreground">
          Решение базовых дифференциальных уравнений первого порядка
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="equation">Дифференциальное уравнение</Label>
              <Input
                id="equation"
                data-testid="input-equation"
                {...form.register("equation")}
                placeholder="dy/dx = 2*x"
                className="font-mono"
              />
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Используйте dy/dx или y' для производной. Примеры: dy/dx = x, y' + y = 0</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="variable">Независимая переменная</Label>
                <Input
                  id="variable"
                  data-testid="input-variable"
                  {...form.register("variable")}
                  placeholder="x"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dependentVariable">Зависимая переменная</Label>
                <Input
                  id="dependentVariable"
                  data-testid="input-dependent-variable"
                  {...form.register("dependentVariable")}
                  placeholder="y"
                  className="font-mono"
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={mutation.isPending}
            data-testid="button-calculate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {mutation.isPending ? "Решить уравнение..." : "Решить уравнение"}
          </Button>
        </form>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
