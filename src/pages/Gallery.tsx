import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Gallery = () => {
  const { data: images, isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  // Placeholder images if database is empty
  const placeholderImages = [
    { title: "Modern Equipment", category: "Facility" },
    { title: "Group Training", category: "Classes" },
    { title: "Cardio Zone", category: "Facility" },
    { title: "Free Weights Area", category: "Facility" },
    { title: "Yoga Session", category: "Classes" },
    { title: "Personal Training", category: "Training" },
  ];

  const displayImages = images && images.length > 0 ? images : placeholderImages;

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-muted-foreground">Loading gallery...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-accent to-accent/70 text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl font-bold animate-fade-up">Gallery</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Take a visual tour of our state-of-the-art facilities and vibrant community.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayImages.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-xl transition-all animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="text-6xl font-bold text-primary/30">
                        {image.title.split(" ")[0][0]}
                        {image.title.split(" ")[1]?.[0] || ""}
                      </div>
                      <p className="text-sm text-muted-foreground px-4">{image.title}</p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-background/80 backdrop-blur-sm">
                      {image.category}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {displayImages.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No images available yet. Check back soon!
            </p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-4xl font-bold">
            Ready to Experience <span className="text-primary">FitZone</span>?
          </h2>
          <p className="text-xl max-w-2xl mx-auto text-muted-foreground">
            Visit us today for a free tour and trial session. See what makes us different!
          </p>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
