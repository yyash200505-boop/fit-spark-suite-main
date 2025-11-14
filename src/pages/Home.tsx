import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dumbbell, Users, Award, Heart } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";

const Home = () => {
  const features = [
    {
      icon: <Dumbbell className="h-8 w-8" />,
      title: "Modern Equipment",
      description: "State-of-the-art machines and free weights for all fitness levels.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Trainers",
      description: "Certified professionals dedicated to your fitness journey.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Group Classes",
      description: "Dynamic classes from yoga to HIIT for every preference.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Wellness Focus",
      description: "Holistic approach with nutrition plans and recovery support.",
    },
  ];

  const testimonials = [
    {
      name: "Jessica Lee",
      text: "FitZone transformed my life! Lost 30 lbs and gained confidence.",
      role: "Member since 2023",
    },
    {
      name: "Marcus Powell",
      text: "The trainers are incredible. Best investment in my health ever.",
      role: "Premium Member",
    },
    {
      name: "Emma Rodriguez",
      text: "Love the energy and community here. It's more than just a gym!",
      role: "Member since 2024",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        
        <div className="relative z-10 text-center px-4 space-y-6 animate-fade-up">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground">
            Train Smart.
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Live Strong.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-secondary-foreground/90 max-w-2xl mx-auto">
            Transform your body, elevate your mind, and join a community dedicated to excellence.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 animate-pulse-glow">
                Start Your Journey
              </Button>
            </Link>
            <Link to="/classes">
              <Button size="lg" variant="outline" className="text-lg px-8 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-secondary">
                View Classes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-primary">FitZone</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group hover:shadow-lg hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            What Our <span className="text-primary">Members</span> Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="animate-fade-in hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="pt-6 space-y-4">
                  <p className="text-lg italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Join FitZone today and get access to world-class facilities, expert trainers, and a supportive community.
          </p>
          <Link to="/memberships">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              View Membership Plans
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
