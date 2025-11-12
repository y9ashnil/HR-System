"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
import { suggestPolicies } from "@/ai/flows/policy-suggestion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from "@/context/auth-context";

export default function PoliciesPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt) return;

    setLoading(true);
    setResult("");
    setError("");

    try {
      const response = await suggestPolicies({ prompt });
      setResult(response.policies);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Intelligent Policy Suggestion"
        description="Use AI to generate HR policy recommendations tailored to your needs."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Describe Your Needs</CardTitle>
                <CardDescription>
                  Explain your company's situation, culture, and what you want to achieve with your new policies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="e.g., We are a fast-growing tech startup of 50 remote employees. We need a flexible work-from-home policy and a clear code of conduct..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={8}
                  disabled={!isAdmin}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={loading || !prompt || !isAdmin} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Suggestions
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>

        <div className="lg:col-span-2">
          <Card className="min-h-[400px]">
            <CardHeader>
              <CardTitle>Suggested Policies</CardTitle>
              <CardDescription>
                Here are the AI-generated policy recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading && (
                <div className="flex flex-col items-center justify-center h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="mt-4 text-muted-foreground">Analyzing your request...</p>
                </div>
              )}
              {error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && (
                <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                  {result}
                </div>
              )}
               {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                    <Sparkles className="h-12 w-12 text-muted-foreground/50"/>
                    <p className="mt-4 text-muted-foreground">Your policy suggestions will appear here.</p>
                </div>
               )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
