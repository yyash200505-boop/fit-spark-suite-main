import { Card, CardContent } from "@/components/ui/card";
import { Award, Target, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const About = () => {
  const { data: trainers } = useQuery({
    queryKey: ["trainers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trainers")
        .select("*")
        .order("created_at");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl font-bold animate-fade-up">About FitZone</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            More than a gym, we're a community dedicated to transforming lives through fitness, 
            wellness, and unwavering support.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary">
                  <Target className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground">
                  Empower every individual to reach their fitness potential through world-class 
                  facilities, expert guidance, and a supportive community.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="inline-flex p-4 rounded-full bg-accent/10 text-accent">
                  <Award className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading fitness destination where transformation meets innovation, 
                  and every member achieves their personal best.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="inline-flex p-4 rounded-full bg-destructive/10 text-destructive">
                  <Heart className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold">Our Values</h3>
                <p className="text-muted-foreground">
                  Excellence, inclusivity, integrity, and community. We believe in holistic wellness 
                  that nurtures body, mind, and spirit.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            Meet Our <span className="text-primary">Expert Trainers</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Certified professionals passionate about helping you achieve your fitness goals.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers?.map((trainer, index) => (
              <Card 
                key={trainer.id} 
                className="overflow-hidden hover:shadow-xl transition-all animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/30">
                    {trainer.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>
                <CardContent className="pt-6 space-y-3">
                  <h3 className="text-2xl font-bold">{trainer.name}</h3>
                  <p className="text-primary font-semibold">{trainer.specialty}</p>
                  <p className="text-muted-foreground text-sm">{trainer.bio}</p>
                  <div className="border-t pt-3 space-y-1">
                    <p className="text-sm">
                      <span className="font-semibold">Certifications:</span> {trainer.certifications}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Experience:</span> {trainer.experience_years} years
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            World-Class <span className="text-primary">Facilities</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Cardio Zone", desc: "Latest treadmills, bikes & ellipticals" },
              { title: "Free Weights", desc: "Full range of dumbbells & barbells" },
              { title: "Group Studio", desc: "Spacious room for dynamic classes" },
              { title: "Recovery Area", desc: "Sauna, stretching & massage zones" },
            ].map((facility, index) => (
              <Card 
                key={index}
                className="text-center hover:scale-105 transition-transform"
              >
                <CardContent className="pt-6 space-y-2">
                  <h3 className="text-xl font-bold">{facility.title}</h3>
                  <p className="text-muted-foreground text-sm">{facility.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
