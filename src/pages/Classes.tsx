import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Clock, Users, Filter } from "lucide-react";

const Classes = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { data: classes, isLoading } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("classes")
        .select(`
          *,
          trainers (name)
        `)
        .order("day");
      if (error) throw error;
      return data;
    },
  });

  const categories = ["All", ...(classes ? Array.from(new Set(classes.map(c => c.category))) : [])];

  const filteredClasses = selectedCategory === "All" 
    ? classes 
    : classes?.filter(c => c.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-muted-foreground">Loading classes...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl font-bold animate-fade-up">Group Classes</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Join energizing group sessions led by expert instructors. All fitness levels welcome!
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="h-5 w-5" />
              <span className="font-semibold">Filter by:</span>
            </div>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses?.map((classItem, index) => (
              <Card
                key={classItem.id}
                className="hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{classItem.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        with {classItem.trainers?.name || "TBD"}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                      {classItem.category}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{classItem.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{classItem.day}</span>
                      <span className="text-muted-foreground">at {classItem.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-primary" />
                      <span>Capacity: {classItem.capacity} people</span>
                    </div>
                  </div>

                  <Button className="w-full" variant="outline">
                    Book Class
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredClasses?.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No classes found in this category.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Classes;
