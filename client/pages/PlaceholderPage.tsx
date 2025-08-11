import React from "react";
import { Button } from "@/components/ui/button";
import { Construction, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface PlaceholderPageProps {
  title?: string;
  description?: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
}) => {
  const location = useLocation();
  const pageName =
    title || location.pathname.replace("/", "").replace("-", " ");
  const capitalizedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="mx-auto w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
          <Construction className="w-8 h-8 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            {capitalizedName} Page
          </h1>
          <p className="text-muted-foreground">
            {description ||
              `The ${capitalizedName.toLowerCase()} page is currently under development. This will be a powerful feature for managing your legal data prediction workflow.`}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Continue prompting to help build out this page's functionality, or
            return to the dashboard.
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild variant="outline" className="gap-2">
              <Link to="/">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </div>

        <div className="glass rounded-lg p-4 text-left space-y-2">
          <h3 className="font-medium text-foreground text-sm">
            Planned Features:
          </h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Real-time data processing and analysis</li>
            <li>• Advanced machine learning predictions</li>
            <li>• Interactive data visualizations</li>
            <li>• Comprehensive reporting tools</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
