'use client';

import { useEffect, useState } from 'react';
import { Play, Headphones, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { sermonsApi, type Sermon } from '@/lib/api';
import { format } from 'date-fns';

export default function SermonsPage() {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const perPage = 9;

  useEffect(() => {
    setLoading(true);
    sermonsApi.getAll(currentPage, perPage)
      .then((data) => {
        setSermons(data.sermons);
        setTotalPages(data.pages);
      })
      .finally(() => setLoading(false));
  }, [currentPage]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              Sermons
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our collection of sermons. Watch, listen, and grow in your faith
              with messages from our pastors and guest speakers.
            </p>
          </div>
        </div>
      </section>

      {/* Sermons Grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="mb-2 h-5 w-24" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="mb-4 h-16 w-full" />
                    <Skeleton className="h-9 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : sermons.length > 0 ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sermons.map((sermon) => (
                  <Card key={sermon.id} className="flex flex-col">
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between">
                        <Badge variant="outline">
                          {format(new Date(sermon.date), 'MMM d, yyyy')}
                        </Badge>
                        {sermon.scripture_reference && (
                          <span className="flex items-center gap-1 text-xs text-primary">
                            <BookOpen className="h-3 w-3" />
                            {sermon.scripture_reference}
                          </span>
                        )}
                      </div>
                      <CardTitle className="line-clamp-2">{sermon.title}</CardTitle>
                      <CardDescription>{sermon.speaker}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col">
                      <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-3">
                        {sermon.description || 'No description available.'}
                      </p>
                      <div className="flex gap-2">
                        {sermon.video_url && (
                          <Button variant="default" size="sm" className="flex-1" asChild>
                            <a href={sermon.video_url} target="_blank" rel="noopener noreferrer">
                              <Play className="mr-1 h-4 w-4" />
                              Watch
                            </a>
                          </Button>
                        )}
                        {sermon.audio_url && (
                          <Button variant="outline" size="sm" className="flex-1" asChild>
                            <a href={sermon.audio_url} target="_blank" rel="noopener noreferrer">
                              <Headphones className="mr-1 h-4 w-4" />
                              Listen
                            </a>
                          </Button>
                        )}
                        {!sermon.video_url && !sermon.audio_url && (
                          <Button variant="outline" size="sm" className="flex-1" disabled>
                            Coming Soon
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="px-4 text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <Card className="py-12 text-center">
              <CardContent>
                <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">No Sermons Available</h3>
                <p className="text-muted-foreground">
                  Check back soon for new messages from our Jerusalem Church of Elohim pastors.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
