import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EventCard } from "@/components/EventCard";
import eventTech from "@/assets/event-tech.jpg";
import eventMusic from "@/assets/event-music.jpg";
import eventArt from "@/assets/event-art.jpg";
import eventFood from "@/assets/event-food.jpg";
import eventSports from "@/assets/event-sports.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";

const featuredEvents = [
  {
    title: "Tech Summit 2024: Future of AI",
    date: "Dec 15, 2024 • 9:00 AM",
    location: "San Francisco Convention Center",
    category: "Technology",
    attendees: 1250,
    image: eventTech,
    price: "$99"
  },
  {
    title: "Summer Music Festival",
    date: "Dec 20, 2024 • 6:00 PM",
    location: "Golden Gate Park",
    category: "Music",
    attendees: 5400,
    image: eventMusic,
    price: "$45"
  },
  {
    title: "Modern Art Exhibition Opening",
    date: "Dec 10, 2024 • 7:00 PM",
    location: "MOMA Gallery",
    category: "Arts",
    attendees: 320,
    image: eventArt,
    price: "Free"
  },
  {
    title: "International Food Festival",
    date: "Dec 18, 2024 • 12:00 PM",
    location: "Downtown Square",
    category: "Food & Drink",
    attendees: 2100,
    image: eventFood,
    price: "Free"
  },
  {
    title: "City Marathon 2024",
    date: "Jan 5, 2025 • 7:00 AM",
    location: "City Center",
    category: "Sports",
    attendees: 3200,
    image: eventSports,
    price: "$35"
  },
  {
    title: "Creative Writing Workshop",
    date: "Dec 12, 2024 • 2:00 PM",
    location: "Community Library",
    category: "Education",
    attendees: 45,
    image: eventWorkshop,
    price: "$25"
  }
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Hero />
        
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Featured Events
                </h2>
                <p className="text-muted-foreground text-lg">
                  Discover the most popular events happening now
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map((event, index) => (
                <EventCard key={index} {...event} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
