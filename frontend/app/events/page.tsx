'use client';

import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { eventsApi, type Event } from '@/lib/api';
import { format, isThisWeek, isThisMonth, isFuture } from 'date-fns';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventsApi.getAll(true)
      .then((data) => setEvents(data.events))
      .finally(() => setLoading(false));
  }, []);

  const thisWeekEvents = events.filter((e) => isThisWeek(new Date(e.start_date)));
  const thisMonthEvents = events.filter((e) => isThisMonth(new Date(e.start_date)) && !isThisWeek(new Date(e.start_date)));
  const upcomingEvents = events.filter((e) => isFuture(new Date(e.start_date)) && !isThisMonth(new Date(e.start_date)));

  const EventCard = ({ event }: { event: Event }) => (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="mb-2 flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">
            {format(new Date(event.start_date), 'EEEE, MMMM d, yyyy')}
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
      <CardContent className="flex flex-1 flex-col">
        <p className="mb-4 flex-1 text-sm text-muted-foreground">
          {event.description || 'No description available.'}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-primary font-medium">
            <Clock className="h-4 w-4" />
            {format(new Date(event.start_date), 'h:mm a')}
            {event.end_date && ` - ${format(new Date(event.end_date), 'h:mm a')}`}
          </div>
          {event.is_recurring && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <RefreshCw className="h-3 w-3" />
              Weekly
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const EventsGrid = ({ eventsList }: { eventsList: Event[] }) => (
    eventsList.length > 0 ? (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {eventsList.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    ) : (
      <Card className="py-12 text-center">
        <CardContent>
          <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
          <p className="text-muted-foreground">No events scheduled for this period.</p>
        </CardContent>
      </Card>
    )
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              Events
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join us for worship, fellowship, and community activities.
              There&apos;s always something happening at Grace Church.
            </p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="mb-2 h-5 w-40" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="mb-4 h-12 w-full" />
                    <Skeleton className="h-5 w-24" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : events.length > 0 ? (
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-8 grid w-full max-w-md mx-auto grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="this-week">This Week</TabsTrigger>
                <TabsTrigger value="this-month">This Month</TabsTrigger>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <EventsGrid eventsList={events} />
              </TabsContent>
              <TabsContent value="this-week">
                <EventsGrid eventsList={thisWeekEvents} />
              </TabsContent>
              <TabsContent value="this-month">
                <EventsGrid eventsList={thisMonthEvents} />
              </TabsContent>
              <TabsContent value="upcoming">
                <EventsGrid eventsList={upcomingEvents} />
              </TabsContent>
            </Tabs>
          ) : (
            <Card className="py-12 text-center">
              <CardContent>
                <Calendar className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">No Upcoming Events</h3>
                <p className="text-muted-foreground">
                  Check back soon for new events and activities.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Regular Services Info */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Regular Services</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Join us every week for worship and fellowship.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Sunday Worship</CardTitle>
                <CardDescription>Main Sanctuary</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>9:00 AM - First Service</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>11:00 AM - Second Service</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Wednesday Bible Study</CardTitle>
                <CardDescription>Fellowship Hall</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>7:00 PM - 8:30 PM</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Youth Group</CardTitle>
                <CardDescription>Youth Center</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Fridays 6:00 PM - 8:00 PM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
