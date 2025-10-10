import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { derivativeRequestSchema, type DerivativeRequest, type CalculationResult } from "@shared/schema";
import { apiRequestJson } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ResultCard } from "@/components/ResultCard";
import { Calculator, Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DerivativePage() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<DerivativeRequest>({
    resolver: zodResolver(derivativeRequestSchema),
    defaultValues: {
      expression: "",
      variable: "x",
      order: 1,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: DerivativeRequest) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/derivative", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = (data: DerivativeRequest) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Вычисление производных</h1>
        <p className="text-muted-foreground">
          Символьное дифференцирование функций любой сложности
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="expression">Функция f(x)</Label>
              <Input
                id="expression"
                data-testid="input-expression"
                {...form.register("expression")}
                placeholder="x^2 + 2*x + 1"
                className="font-mono"
              />
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Используйте: +, -, *, /, ^, sin(), cos(), tan(), exp(), log(), sqrt()</span>
              </p>
              {form.formState.errors.expression && (
                <p className="text-sm text-destructive">{form.formState.errors.expression.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="variable">Переменная</Label>
                <Input
                  id="variable"
                  data-testid="input-variable"
                  {...form.register("variable")}
                  placeholder="x"
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="order">Порядок производной</Label>
                <Select
                  value={form.watch("order").toString()}
                  onValueChange={(value) => form.setValue("order", parseInt(value))}
                >
                  <SelectTrigger id="order" data-testid="select-order">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={n.toString()}>
                        {n} {n === 1 ? '(первая)' : n === 2 ? '(вторая)' : n === 3 ? '(третья)' : `(${n}-я)`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
            {mutation.isPending ? "Вычисление..." : "Вычислить производную"}
          </Button>
        </form>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
