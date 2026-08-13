'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin, Play, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { sermonsApi, eventsApi, type Sermon, type Event } from '@/lib/api';
import { format } from 'date-fns';

export default function HomePage() {
  const [latestSermon, setLatestSermon] = useState<Sermon | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);

  useEffect(() => {
    sermonsApi.getAll(1, 1).then((data) => {
      if (data.sermons.length > 0) {
        setLatestSermon(data.sermons[0]);
      }
    });
    eventsApi.getAll(true).then((data) => {
      setUpcomingEvents(data.events.slice(0, 3));
    });
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-32">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6">
              Join us this Saturday at 9 AM or 11 AM
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Welcome to Jerusalem Church of Elohim
            </h1>
            <p className="mb-8 text-lg text-primary-foreground/80 text-pretty leading-relaxed md:text-xl">
              A welcoming community of faith, growing together in love and service.
              Experience the warmth of Christian fellowship and the power of God&apos;s word.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/contact">Plan Your Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Clock className="mx-auto mb-3 h-8 w-8 text-primary" />
                <h3 className="font-semibold">Saturday Worship</h3>
                <p className="text-muted-foreground">9:00 AM & 11:00 AM</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <BookOpen className="mx-auto mb-3 h-8 w-8 text-primary" />
                <h3 className="font-semibold">Wednesday Bible Study</h3>
                <p className="text-muted-foreground">7:00 PM</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <MapPin className="mx-auto mb-3 h-8 w-8 text-primary" />
                <h3 className="font-semibold">Location</h3>
                <p className="text-muted-foreground">Elohim Church, Nairobi-Kenya</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest Sermon */}
      {latestSermon && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Latest Sermon</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Missed our latest message? Watch or listen to our most recent sermon.
              </p>
            </div>
            <Card className="mx-auto max-w-4xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative flex aspect-video items-center justify-center bg-primary/10 md:aspect-auto">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Play className="h-8 w-8" />
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <Badge variant="outline" className="mb-3">
                    {format(new Date(latestSermon.date), 'MMMM d, yyyy')}
                  </Badge>
                  <CardTitle className="mb-2 text-2xl">{latestSermon.title}</CardTitle>
                  <p className="mb-2 text-sm text-muted-foreground">
                    {latestSermon.speaker}
                  </p>
                  {latestSermon.scripture_reference && (
                    <p className="mb-4 text-sm text-primary font-medium">
                      {latestSermon.scripture_reference}
                    </p>
                  )}
                  <p className="mb-6 text-muted-foreground line-clamp-3">
                    {latestSermon.description}
                  </p>
                  <Button asChild>
                    <Link href="/sermons">
                      View All Sermons
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="mb-2 text-3xl font-bold md:text-4xl">Upcoming Events</h2>
              <p className="text-muted-foreground">
                Join us for fellowship and community activities.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/events">
                View All Events
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          {upcomingEvents.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="flex flex-col">
                  <CardHeader>
                    <div className="mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {format(new Date(event.start_date), 'EEEE, MMMM d')}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    {event.location && (
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {event.description}
                    </p>
                  </CardContent>
                  <div className="px-6 pb-6">
                    <p className="text-sm font-medium text-primary">
                      {format(new Date(event.start_date), 'h:mm a')}
                      {event.end_date && ` - ${format(new Date(event.end_date), 'h:mm a')}`}
                    </p>
                    {event.is_recurring && (
                      <Badge variant="secondary" className="mt-2">
                        Weekly
                      </Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-12 text-center">
              <CardContent>
                <p className="text-muted-foreground">No upcoming events at this time.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center md:p-12">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Get Connected</h2>
              <p className="mx-auto mb-8 max-w-2xl text-primary-foreground/80">
                Whether you&apos;re new to faith or have been walking with God for years,
                there&apos;s a place for you here. Join Elohim community and grow together.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/register">Become a Member</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
