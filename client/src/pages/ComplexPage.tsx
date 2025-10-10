import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { complexNumberSchema, type ComplexNumberOperation, type CalculationResult } from "@shared/schema";
import { apiRequestJson } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ResultCard } from "@/components/ResultCard";
import { Calculator } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ComplexPage() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const form = useForm<ComplexNumberOperation>({
    resolver: zodResolver(complexNumberSchema),
    defaultValues: {
      operation: "add",
      real1: 0,
      imaginary1: 0,
      real2: 0,
      imaginary2: 0,
    },
  });

  const operation = form.watch("operation");
  const needsSecondNumber = !["modulus", "argument", "conjugate"].includes(operation);

  const mutation = useMutation({
    mutationFn: (data: ComplexNumberOperation) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/complex", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = (data: ComplexNumberOperation) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Комплексные числа</h1>
        <p className="text-muted-foreground">
          Операции с комплексными числами в форме a + bi
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Операция</Label>
              <Select
                value={form.watch("operation")}
                onValueChange={(value) => form.setValue("operation", value as any)}
              >
                <SelectTrigger data-testid="select-operation">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="add">Сложение</SelectItem>
                  <SelectItem value="subtract">Вычитание</SelectItem>
                  <SelectItem value="multiply">Умножение</SelectItem>
                  <SelectItem value="divide">Деление</SelectItem>
                  <SelectItem value="modulus">Модуль |z|</SelectItem>
                  <SelectItem value="argument">Аргумент arg(z)</SelectItem>
                  <SelectItem value="conjugate">Сопряженное z̄</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-3 block">Первое число: z₁ = a + bi</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="real1" className="text-sm text-muted-foreground">
                      Действительная часть (a)
                    </Label>
                    <Input
                      id="real1"
                      type="number"
                      step="any"
                      data-testid="input-real1"
                      {...form.register("real1", { valueAsNumber: true })}
                      className="font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="imaginary1" className="text-sm text-muted-foreground">
                      Мнимая часть (b)
                    </Label>
                    <Input
                      id="imaginary1"
                      type="number"
                      step="any"
                      data-testid="input-imaginary1"
                      {...form.register("imaginary1", { valueAsNumber: true })}
                      className="font-mono"
                    />
                  </div>
                </div>
              </div>

              {needsSecondNumber && (
                <div>
                  <Label className="mb-3 block">Второе число: z₂ = c + di</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="real2" className="text-sm text-muted-foreground">
                        Действительная часть (c)
                      </Label>
                      <Input
                        id="real2"
                        type="number"
                        step="any"
                        data-testid="input-real2"
                        {...form.register("real2", { valueAsNumber: true })}
                        className="font-mono"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="imaginary2" className="text-sm text-muted-foreground">
                        Мнимая часть (d)
                      </Label>
                      <Input
                        id="imaginary2"
                        type="number"
                        step="any"
                        data-testid="input-imaginary2"
                        {...form.register("imaginary2", { valueAsNumber: true })}
                        className="font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={mutation.isPending}
            data-testid="button-calculate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {mutation.isPending ? "Вычисление..." : "Вычислить"}
          </Button>
        </form>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
