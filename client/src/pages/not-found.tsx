import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Calculator className="w-10 h-10 text-primary" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="text-xl text-muted-foreground">Страница не найдена</p>
        </div>
        <Button asChild data-testid="button-home">
          <Link href="/">
            Вернуться на главную
          </Link>
        </Button>
      </div>
    </div>
  );
}
