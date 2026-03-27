'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calendar, BookOpen, User, Settings, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/lib/auth-context';
import { sermonsApi, eventsApi, type Sermon, type Event } from '@/lib/api';
import { format } from 'date-fns';

export default function MemberPortalPage() {
  const router = useRouter();
  const { user, isLoading: authLoading, isAdmin } = useAuth();
  const [latestSermons, setLatestSermons] = useState<Sermon[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      Promise.all([
        sermonsApi.getAll(1, 3),
        eventsApi.getAll(true),
      ]).then(([sermonsData, eventsData]) => {
        setLatestSermons(sermonsData.sermons);
        setUpcomingEvents(eventsData.events.slice(0, 3));
      }).finally(() => setLoading(false));
    }
  }, [user]);

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6">
          <Skeleton className="h-48 w-full" />
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Welcome Section */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">
                Welcome, {user.first_name}!
              </h1>
              <p className="mt-2 text-muted-foreground">
                Your personal member portal at Grace Church
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link href="/member/profile">
                  <Settings className="mr-2 h-4 w-4" />
                  My Profile
                </Link>
              </Button>
              {isAdmin && (
                <Button asChild>
                  <Link href="/admin">
                    Admin Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="border-b py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="text-center">
              <CardContent className="py-6">
                <User className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Member Status</p>
                <p className="font-semibold capitalize">{user.role}</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="py-6">
                <Calendar className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-semibold">
                  {format(new Date(user.created_at), 'MMMM yyyy')}
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="py-6">
                <BookOpen className="mx-auto mb-2 h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Upcoming Events</p>
                <p className="font-semibold">{upcomingEvents.length}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Latest Sermons */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Latest Sermons</CardTitle>
                  <CardDescription>Catch up on recent messages</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/sermons">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex flex-col gap-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-20 w-full" />
                    ))}
                  </div>
                ) : latestSermons.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {latestSermons.map((sermon) => (
                      <div key={sermon.id} className="flex items-start justify-between gap-4 rounded-lg border p-4">
                        <div className="flex-1">
                          <h4 className="font-medium line-clamp-1">{sermon.title}</h4>
                          <p className="text-sm text-muted-foreground">{sermon.speaker}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(sermon.date), 'MMM d, yyyy')}
                          </p>
                        </div>
                        {sermon.scripture_reference && (
                          <Badge variant="secondary" className="text-xs">
                            {sermon.scripture_reference}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No sermons available</p>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>Don&apos;t miss out on these activities</CardDescription>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/events">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex flex-col gap-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-20 w-full" />
                    ))}
                  </div>
                ) : upcomingEvents.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-start justify-between gap-4 rounded-lg border p-4">
                        <div className="flex-1">
                          <h4 className="font-medium line-clamp-1">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">{event.location}</p>
                          <p className="text-xs text-primary font-medium">
                            {format(new Date(event.start_date), 'EEE, MMM d')} at {format(new Date(event.start_date), 'h:mm a')}
                          </p>
                        </div>
                        {event.is_recurring && (
                          <Badge variant="secondary" className="text-xs">Weekly</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">No upcoming events</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
              <Link href="/sermons">
                <BookOpen className="h-6 w-6" />
                <span>Watch Sermons</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
              <Link href="/events">
                <Calendar className="h-6 w-6" />
                <span>View Events</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
              <Link href="/contact">
                <User className="h-6 w-6" />
                <span>Contact Us</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-6" asChild>
              <Link href="/member/profile">
                <Settings className="h-6 w-6" />
                <span>Edit Profile</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
