import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

const Memberships = () => {
  const { data: memberships, isLoading } = useQuery({
    queryKey: ["memberships"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("memberships")
        .select("*")
        .order("price");
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-muted-foreground">Loading memberships...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl font-bold animate-fade-up">Choose Your Plan</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Flexible membership options designed to fit your lifestyle and goals.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {memberships?.map((plan, index) => (
              <Card
                key={plan.id}
                className={`relative overflow-hidden hover:shadow-2xl transition-all animate-fade-in ${
                  plan.is_popular ? "border-2 border-primary scale-105" : ""
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {plan.is_popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Most Popular
                  </div>
                )}
                
                <CardHeader className="text-center space-y-4 pt-8">
                  <h3 className="text-3xl font-bold">{plan.name}</h3>
                  <div>
                    <span className="text-5xl font-bold text-primary">
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground">/{plan.duration}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Link to="/auth" className="w-full">
                    <Button
                      size="lg"
                      className="w-full"
                      variant={plan.is_popular ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center space-y-4">
            <h3 className="text-2xl font-bold">All Plans Include</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-8">
              <div className="p-4 rounded-lg bg-muted">
                <p className="font-semibold">No Commitment</p>
                <p className="text-sm text-muted-foreground">Cancel anytime</p>
              </div>
              <div className="p-4 rounded-lg bg-muted">
                <p className="font-semibold">24/7 Access</p>
                <p className="text-sm text-muted-foreground">Train on your schedule</p>
              </div>
              <div className="p-4 rounded-lg bg-muted">
                <p className="font-semibold">Free Trial</p>
                <p className="text-sm text-muted-foreground">7-day money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Memberships;
