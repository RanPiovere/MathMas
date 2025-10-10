import { Card } from "@/components/ui/card";
import { MathDisplay } from "./MathDisplay";
import { CheckCircle, XCircle } from "lucide-react";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ResultCardProps {
  success: boolean;
  result?: string;
  latex?: string;
  steps?: string[];
  error?: string;
}

export function ResultCard({ success, result, latex, steps, error }: ResultCardProps) {
  if (!success && error) {
    return (
      <Card className="p-6 border-l-4 border-l-destructive" data-testid="card-error">
        <div className="flex items-start gap-3">
          <XCircle className="w-5 h-5 text-destructive mt-0.5" />
          <div>
            <h3 className="font-semibold text-destructive mb-1">Ошибка</h3>
            <p className="text-sm text-muted-foreground">{error}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (!success || !result) {
    return null;
  }

  return (
    <Card className="p-6 border-l-4 border-l-primary" data-testid="card-result">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-3">Результат</h3>
            {latex ? (
              <div className="bg-card rounded-lg p-4 overflow-x-auto">
                <MathDisplay latex={latex} block />
              </div>
            ) : (
              <div className="bg-card rounded-lg p-4 font-mono text-lg" data-testid="text-result">
                {result}
              </div>
            )}
          </div>
        </div>

        {steps && steps.length > 0 && (
          <Accordion type="single" collapsible>
            <AccordionItem value="steps" className="border-none">
              <AccordionTrigger className="text-sm hover:no-underline py-2" data-testid="button-toggle-steps">
                Пошаговое решение ({steps.length} {steps.length === 1 ? 'шаг' : 'шагов'})
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 mt-2">
                  {steps.map((step, index) => (
                    <div key={index} className="flex gap-3" data-testid={`step-${index}`}>
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1 bg-card rounded-lg p-3">
                        <p className="text-sm font-mono">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>
    </Card>
  );
}
