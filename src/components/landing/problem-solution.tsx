import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, X } from 'lucide-react';

export function ProblemSolution() {
  const problems = [
    'Copying viral videos without understanding why they work',
    'Posting content based on gut feeling and trends',
    'Waiting weeks to see if your video performs well',
    'Missing the specific elements that drive conversions',
    'Guessing which hooks will actually grab attention',
  ];

  const solutions = [
    'Understanding the exact psychology behind viral success',
    'Making data-driven decisions with AI-powered insights',
    'Getting instant feedback before you even publish',
    'Identifying precise conversion triggers and weak spots',
    'Testing hook effectiveness with scientific precision',
  ];

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Stop Copying. Start Understanding.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              See why successful creators analyze first, then create
            </p>
          </div>

          {/* Two Column Comparison */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Problems Side */}
            <Card className="border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900">
                    <X className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  Still Doing This?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {problems.map((problem, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {problem}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-lg bg-red-100/50 dark:bg-red-900/30 p-4">
                  <p className="text-xs font-medium text-red-700 dark:text-red-300">
                    Result: 80% of TikTok Shop creators quit within 3 months due
                    to poor performance
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Solutions Side */}
            <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  Start Doing This
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {solutions.map((solution, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {solution}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-lg bg-green-100/50 dark:bg-green-900/30 p-4">
                  <p className="text-xs font-medium text-green-700 dark:text-green-300">
                    Result: Our users see 312% average improvement in conversion
                    rates within 30 days
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom insight */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              The difference between successful and struggling creators isn't
              luck—it's having the right insights at the right time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
