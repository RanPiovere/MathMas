import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { matrixOperationSchema, type MatrixOperation, type CalculationResult } from "@shared/schema";
import { apiRequestJson } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ResultCard } from "@/components/ResultCard";
import { Calculator, Plus, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function MatrixPage() {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [matrixASize, setMatrixASize] = useState({ rows: 2, cols: 2 });
  const [matrixBSize, setMatrixBSize] = useState({ rows: 2, cols: 2 });
  const [matrixA, setMatrixA] = useState<number[][]>([[0, 0], [0, 0]]);
  const [matrixB, setMatrixB] = useState<number[][]>([[0, 0], [0, 0]]);

  const form = useForm<MatrixOperation>({
    resolver: zodResolver(matrixOperationSchema),
    defaultValues: {
      operation: "add",
      matrixA: [[0, 0], [0, 0]],
      matrixB: [[0, 0], [0, 0]],
    },
  });

  const operation = form.watch("operation");
  const needsMatrixB = ["add", "subtract", "multiply"].includes(operation);

  const mutation = useMutation({
    mutationFn: (data: MatrixOperation) => 
      apiRequestJson<CalculationResult>("POST", "/api/calculate/matrix", data),
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const onSubmit = () => {
    const data: MatrixOperation = {
      operation: form.getValues("operation"),
      matrixA,
      matrixB: needsMatrixB ? matrixB : undefined,
    };
    mutation.mutate(data);
  };

  const updateMatrixSize = (
    matrix: 'A' | 'B',
    dimension: 'rows' | 'cols',
    value: number
  ) => {
    if (matrix === 'A') {
      const newSize = { ...matrixASize, [dimension]: value };
      setMatrixASize(newSize);
      const newMatrix = Array(newSize.rows).fill(0).map((_, i) =>
        Array(newSize.cols).fill(0).map((_, j) => matrixA[i]?.[j] || 0)
      );
      setMatrixA(newMatrix);
    } else {
      const newSize = { ...matrixBSize, [dimension]: value };
      setMatrixBSize(newSize);
      const newMatrix = Array(newSize.rows).fill(0).map((_, i) =>
        Array(newSize.cols).fill(0).map((_, j) => matrixB[i]?.[j] || 0)
      );
      setMatrixB(newMatrix);
    }
  };

  const updateCell = (matrix: 'A' | 'B', row: number, col: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    if (matrix === 'A') {
      const newMatrix = [...matrixA];
      newMatrix[row][col] = numValue;
      setMatrixA(newMatrix);
    } else {
      const newMatrix = [...matrixB];
      newMatrix[row][col] = numValue;
      setMatrixB(newMatrix);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Матричные операции</h1>
        <p className="text-muted-foreground">
          Сложение, умножение, транспонирование, определитель, обратная матрица
        </p>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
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
                <SelectItem value="add">Сложение (A + B)</SelectItem>
                <SelectItem value="subtract">Вычитание (A - B)</SelectItem>
                <SelectItem value="multiply">Умножение (A × B)</SelectItem>
                <SelectItem value="transpose">Транспонирование (A^T)</SelectItem>
                <SelectItem value="determinant">Определитель (|A|)</SelectItem>
                <SelectItem value="inverse">Обратная матрица (A^-1)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Матрица A</Label>
                <div className="flex items-center gap-2">
                  <Select
                    value={matrixASize.rows.toString()}
                    onValueChange={(v) => updateMatrixSize('A', 'rows', parseInt(v))}
                  >
                    <SelectTrigger className="w-20" data-testid="select-matrix-a-rows">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <X className="w-4 h-4 text-muted-foreground" />
                  <Select
                    value={matrixASize.cols.toString()}
                    onValueChange={(v) => updateMatrixSize('A', 'cols', parseInt(v))}
                  >
                    <SelectTrigger className="w-20" data-testid="select-matrix-a-cols">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${matrixASize.cols}, 1fr)` }}>
                {matrixA.map((row, i) =>
                  row.map((cell, j) => (
                    <Input
                      key={`a-${i}-${j}`}
                      type="number"
                      value={cell}
                      onChange={(e) => updateCell('A', i, j, e.target.value)}
                      className="text-center font-mono"
                      data-testid={`input-matrix-a-${i}-${j}`}
                    />
                  ))
                )}
              </div>
            </div>

            {needsMatrixB && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Матрица B</Label>
                  <div className="flex items-center gap-2">
                    <Select
                      value={matrixBSize.rows.toString()}
                      onValueChange={(v) => updateMatrixSize('B', 'rows', parseInt(v))}
                    >
                      <SelectTrigger className="w-20" data-testid="select-matrix-b-rows">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <X className="w-4 h-4 text-muted-foreground" />
                    <Select
                      value={matrixBSize.cols.toString()}
                      onValueChange={(v) => updateMatrixSize('B', 'cols', parseInt(v))}
                    >
                      <SelectTrigger className="w-20" data-testid="select-matrix-b-cols">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${matrixBSize.cols}, 1fr)` }}>
                  {matrixB.map((row, i) =>
                    row.map((cell, j) => (
                      <Input
                        key={`b-${i}-${j}`}
                        type="number"
                        value={cell}
                        onChange={(e) => updateCell('B', i, j, e.target.value)}
                        className="text-center font-mono"
                        data-testid={`input-matrix-b-${i}-${j}`}
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <Button 
            type="button"
            onClick={onSubmit}
            className="w-full" 
            disabled={mutation.isPending}
            data-testid="button-calculate"
          >
            <Calculator className="w-4 h-4 mr-2" />
            {mutation.isPending ? "Вычисление..." : "Вычислить"}
          </Button>
        </div>
      </Card>

      {result && <ResultCard {...result} />}
    </div>
  );
}
