import React from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="mx-auto w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-destructive" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Page Not Found</h1>
          <p className="text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex gap-3 justify-center">
          <Button asChild variant="outline" className="gap-2">
            <Link to="/">
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </Link>
          </Button>
          <Button asChild className="gap-2">
            <Link to="/">
              <Home className="w-4 h-4" />
              Dashboard
            </Link>
          </Button>
        </div>

        <div className="glass rounded-lg p-4 text-left">
          <h3 className="font-medium text-foreground text-sm mb-2">
            Available Pages:
          </h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <Link
              to="/"
              className="block hover:text-foreground transition-colors"
            >
              • Dashboard
            </Link>
            <Link
              to="/predictions"
              className="block hover:text-foreground transition-colors"
            >
              • Predictions
            </Link>
            <Link
              to="/analytics"
              className="block hover:text-foreground transition-colors"
            >
              • Analytics
            </Link>
            <Link
              to="/cases"
              className="block hover:text-foreground transition-colors"
            >
              • Legal Cases
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
