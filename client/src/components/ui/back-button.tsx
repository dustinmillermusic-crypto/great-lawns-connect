import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function BackButton() {
  return (
    <Link href="/">
      <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground -ml-2 mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Button>
    </Link>
  );
}