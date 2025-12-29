import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    slug: "outdoor-storage-safety-tips",
    title: "Outdoor Storage Safety Tips for Heavy Equipment and Trucks",
    excerpt: "Learn the essential safety practices to protect your valuable equipment while in outdoor storage facilities.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    category: "Safety",
  },
  {
    slug: "contractor-storage-permits-rules",
    title: "Outdoor Storage for Contractors: Permits, Rules and Risks",
    excerpt: "Navigate the regulations and requirements for storing contractor equipment in outdoor facilities.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    date: "Dec 10, 2024",
    readTime: "7 min read",
    category: "Compliance",
  },
  {
    slug: "choosing-contractor-storage",
    title: "Contractor Storage Near Me: How to Choose the Right Yard",
    excerpt: "A comprehensive guide to selecting the best storage facility for your contractor equipment and tools.",
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&h=400&fit=crop",
    date: "Dec 5, 2024",
    readTime: "6 min read",
    category: "Guide",
  },
];

const BlogPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Latest Articles
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Storage Tips & <span className="text-accent">Industry Insights</span>
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="w-fit border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/blog">
              View All Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="font-heading font-bold text-lg text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
