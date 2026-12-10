'use client';

import { useState, useMemo } from 'react';
import Link from "next/link";
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SEOHead from '@/components/SEOHead';
import { blogPosts } from '@/data/blogPosts';

const CATEGORIES = [
  { key: 'ALL', label: 'All Guides' },
  { key: 'JUPEB', label: 'JUPEB' },
  { key: 'IJMB', label: 'IJMB' },
  { key: 'Direct Entry', label: 'Direct Entry' },
  { key: 'Comparison', label: 'Comparison' },
  { key: 'Subjects', label: 'Subjects & Exams' },
] as const;

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...blogPosts]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .filter((post) => {
        const matchesSearch =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q));

        const matchesCategory =
          selectedCategory === 'ALL' ||
          post.tags.some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase())) ||
          post.title.toLowerCase().includes(selectedCategory.toLowerCase());

        return matchesSearch && matchesCategory;
      });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SEOHead
        title="IJMB & JUPEB Blog – Latest News, Admission Updates & Guides"
        description="Stay updated with IJMB and JUPEB news, admission guides, direct entry tips, 36-state centres, and university requirements."
        canonical="https://www.ijmb.info/blog"
        keywords="IJMB blog, JUPEB blog, direct entry admission, JUPEB guide, IJMB guide, Nigeria education blog"
      />

      <div className="min-h-screen bg-muted/20 pb-20">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">IJMB &amp; JUPEB Blog &amp; Guides</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Expert guides on IJMB &amp; JUPEB registration, fees, study centres across all 36 states, and 200-level Direct Entry admission.
            </p>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          {/* Search + Category Pills */}
          <div className="space-y-4">
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search JUPEB, IJMB, Medicine, Law, Lagos..."
                className="pl-10 bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    selectedCategory === cat.key
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.id} className="bg-background rounded-xl overflow-hidden shadow-sm border hover:shadow-md transition-shadow flex flex-col h-full">
                  <Link href={`/blog/${post.slug}`} className="block aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Link href={`/blog/${post.slug}`} className="group">
                      <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t text-xs text-muted-foreground mt-auto">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <User size={14} /> {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} /> {new Date(post.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <Button asChild variant="ghost" className="w-full mt-4 justify-between group">
                      <Link href={`/blog/${post.slug}`}>
                        Read Article <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No articles found matching your filter.</p>
              <Button variant="link" onClick={() => { setSearchQuery(''); setSelectedCategory('ALL'); }}>Clear filters</Button>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Blog;
