import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { limitRequestSchema, type LimitRequest, type CalculationResult } from "@shared/schema";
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

export default function LimitPage() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<LimitRequest>({
    resolver: zodResolver(limitRequestSchema),
    defaultValues: {
      expression: "",
      variable: "x",
      approachValue: "",
      direction: "both",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: LimitRequest) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/limit", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = (data: LimitRequest) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Вычисление пределов</h1>
        <p className="text-muted-foreground">
          Пределы функций при стремлении переменной к точке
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
                placeholder="(x^2 - 1)/(x - 1)"
                className="font-mono"
              />
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Используйте: +, -, *, /, ^, sin(), cos(), tan(), exp(), log()</span>
              </p>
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
                <Label htmlFor="approachValue">Стремится к</Label>
                <Input
                  id="approachValue"
                  data-testid="input-approach-value"
                  {...form.register("approachValue")}
                  placeholder="1 или Infinity"
                  className="font-mono"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Направление</Label>
              <Select
                value={form.watch("direction")}
                onValueChange={(value) => form.setValue("direction", value as any)}
              >
                <SelectTrigger data-testid="select-direction">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="both">Двусторонний предел</SelectItem>
                  <SelectItem value="left">Слева (x → a⁻)</SelectItem>
                  <SelectItem value="right">Справа (x → a⁺)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={mutation.isPending}
            data-testid="button-calculate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {mutation.isPending ? "Вычисление..." : "Вычислить предел"}
          </Button>
        </form>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
