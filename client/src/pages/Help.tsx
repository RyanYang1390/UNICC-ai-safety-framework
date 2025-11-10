import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, BookOpen, FileText, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Help() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-help-title">Help & Documentation</h1>
        <p className="text-muted-foreground mt-1">
          Resources and guides for the UN AI Safety Testing Framework
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <CardTitle>User Guide</CardTitle>
            </div>
            <CardDescription>
              Comprehensive documentation for all features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Learn how to register AI systems, conduct risk assessments, execute testing protocols, and navigate the ASRB review process.
            </p>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              View Documentation
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" />
              <CardTitle>Video Tutorials</CardTitle>
            </div>
            <CardDescription>
              Step-by-step video guides
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Watch tutorial videos covering system registration, compliance frameworks, and automated audits.
            </p>
            <Button variant="outline" size="sm">
              <Video className="h-4 w-4 mr-2" />
              Watch Tutorials
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              <CardTitle>FAQ</CardTitle>
            </div>
            <CardDescription>
              Frequently asked questions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Find answers to common questions about AI risk tiers, compliance frameworks, and testing protocols.
            </p>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Browse FAQ
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Framework Standards</CardTitle>
            </div>
            <CardDescription>
              Compliance framework documentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Access detailed documentation for UN Framework, EU AI Act, and NIST AI RMF standards.
            </p>
            <Button variant="outline" size="sm">
              <BookOpen className="h-4 w-4 mr-2" />
              View Standards
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
