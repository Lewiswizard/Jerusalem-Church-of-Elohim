import { Metadata } from 'next';
import { Heart, Users, BookOpen, Globe, Target, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Grace Church - our history, mission, values, and leadership. Discover our commitment to faith, community, and service.',
};

const values = [
  {
    icon: Heart,
    title: 'Love',
    description: 'We believe in demonstrating God\'s love through our actions, words, and service to others.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We foster authentic relationships and support one another through life\'s journey.',
  },
  {
    icon: BookOpen,
    title: 'Scripture',
    description: 'We are grounded in the teachings of the Bible, seeking wisdom and guidance from God\'s Word.',
  },
  {
    icon: Globe,
    title: 'Service',
    description: 'We are called to serve our local community and reach out to those in need around the world.',
  },
];

const leadership = [
  {
    name: 'Pastor John Smith',
    role: 'Senior Pastor',
    description: 'Pastor John has led our congregation for over 15 years, bringing passionate preaching and compassionate leadership.',
  },
  {
    name: 'Sarah Johnson',
    role: 'Worship Director',
    description: 'Sarah leads our worship team with excellence, creating an atmosphere of praise and reverence.',
  },
  {
    name: 'Michael Williams',
    role: 'Youth Pastor',
    description: 'Michael is dedicated to nurturing the faith of our young people and creating engaging programs for teens.',
  },
  {
    name: 'Emily Davis',
    role: 'Children\'s Ministry Director',
    description: 'Emily creates a fun and safe environment where children can learn about God\'s love.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              About Grace Church
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over 50 years, Grace Church has been a beacon of hope and faith in our community.
              We are a diverse family united by our love for God and one another.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To love God wholeheartedly, to love others unconditionally, and to make disciples
                  who transform their communities through faith, hope, and love. We exist to glorify
                  God and help people discover and develop a personal relationship with Jesus Christ.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be a thriving, multigenerational church where every person experiences God&apos;s
                  transforming love and is empowered to impact their world. We envision a community
                  marked by authentic worship, deep relationships, and meaningful service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our History */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Our History</h2>
            <div className="prose prose-gray mx-auto max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Grace Church was founded in 1975 by a small group of families who shared a vision
                for a church that would be rooted in Scripture and committed to loving their neighbors.
                What began as weekly gatherings in a living room has grown into a vibrant congregation
                of over 500 members.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the decades, we have weathered challenges and celebrated countless blessings.
                We have seen lives transformed, families strengthened, and communities served.
                Our current building was completed in 1995 and has been a hub of worship, learning,
                and fellowship ever since.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Grace Church continues to grow and evolve while staying true to our founding
                principles. We remain committed to preaching the Gospel, caring for one another,
                and reaching out to those who have yet to experience God&apos;s amazing grace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Values</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              These core values guide everything we do as a church family.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Leadership</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Meet the dedicated team that serves and leads our church family.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((leader) => (
              <Card key={leader.name}>
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-2xl font-bold text-primary">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle className="text-center">{leader.name}</CardTitle>
                  <CardDescription className="text-center">{leader.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-sm text-muted-foreground">{leader.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Beliefs Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">What We Believe</h2>
            <div className="flex flex-col gap-6">
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 font-semibold">The Bible</h3>
                <p className="text-sm text-muted-foreground">
                  We believe the Bible is the inspired, infallible Word of God and our ultimate authority
                  for faith and practice.
                </p>
              </div>
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 font-semibold">God</h3>
                <p className="text-sm text-muted-foreground">
                  We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.
                </p>
              </div>
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 font-semibold">Jesus Christ</h3>
                <p className="text-sm text-muted-foreground">
                  We believe Jesus Christ is the Son of God, born of a virgin, lived a sinless life,
                  died for our sins, rose again, and will return.
                </p>
              </div>
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 font-semibold">Salvation</h3>
                <p className="text-sm text-muted-foreground">
                  We believe salvation is by grace through faith in Jesus Christ alone, not by works,
                  and is available to all who believe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
