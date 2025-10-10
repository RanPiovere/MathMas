import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { integralRequestSchema, type IntegralRequest, type CalculationResult } from "@shared/schema";
import { apiRequestJson } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ResultCard } from "@/components/ResultCard";
import { Calculator, Info } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

export default function IntegralPage() {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isDefinite, setIsDefinite] = useState(false);

  const form = useForm<IntegralRequest>({
    resolver: zodResolver(integralRequestSchema),
    defaultValues: {
      expression: "",
      variable: "x",
      lowerLimit: undefined,
      upperLimit: undefined,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: IntegralRequest) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/integral", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = (data: IntegralRequest) => {
    if (!isDefinite) {
      data.lowerLimit = undefined;
      data.upperLimit = undefined;
    }
    mutation.mutate(data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Вычисление интегралов</h1>
        <p className="text-muted-foreground">
          Определенные и неопределенные интегралы
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="expression">Подинтегральная функция</Label>
              <Input
                id="expression"
                data-testid="input-expression"
                {...form.register("expression")}
                placeholder="x^2"
                className="font-mono"
              />
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Используйте: +, -, *, /, ^, sin(), cos(), exp(), log()</span>
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="variable">Переменная интегрирования</Label>
              <Input
                id="variable"
                data-testid="input-variable"
                {...form.register("variable")}
                placeholder="x"
                className="font-mono"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox 
                id="definite" 
                checked={isDefinite} 
                onCheckedChange={(checked) => setIsDefinite(checked as boolean)}
                data-testid="checkbox-definite"
              />
              <Label htmlFor="definite" className="cursor-pointer">
                Определенный интеграл (с пределами)
              </Label>
            </div>

            {isDefinite && (
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <Label htmlFor="lowerLimit">Нижний предел</Label>
                  <Input
                    id="lowerLimit"
                    data-testid="input-lower-limit"
                    {...form.register("lowerLimit")}
                    placeholder="0"
                    className="font-mono"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="upperLimit">Верхний предел</Label>
                  <Input
                    id="upperLimit"
                    data-testid="input-upper-limit"
                    {...form.register("upperLimit")}
                    placeholder="1"
                    className="font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={mutation.isPending}
            data-testid="button-calculate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {mutation.isPending ? "Вычисление..." : "Вычислить интеграл"}
          </Button>
        </form>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
