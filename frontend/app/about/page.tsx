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
    name: 'Elijah Kiprono Soi',
    role: 'General Overseer',
    description: 'Elijah Kiprono Soi has led our congregation for many years, bringing passionate preaching and compassionate leadership.',
  },
  {
    name: 'Pastor Joshua Chepkwony',
    role: 'National Chairman',
    description: 'Joshua Chepkwony is dedicated to nurturing the faith of all people and creating engaging programs for the church of Elohim.',
  },
  {
    name: 'Amos Rono',
    role: 'Secretary General',
    description: 'Amos is commited to the Jerusalem Church of Elohim as our Secretary General and programs for the church.',
  },
  {
    name: '--------',
    role: '-----------------',
    description: ' creates a fun and safe environment where children can learn about God\'s love.',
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
              About Jerusalem Church of Elohim
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For many years, Jerusalem Church of Elohim has been a beacon of hope and faith in our community.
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
                  To proclaim the truth of ELOHIM and the teachings of the Messiah, guiding all people 
                  into the righteousness, repentance and obedience to his commandments. We are committed 
                  to nurturing spiritual growth, strengthening faith and preparing believers for the Kingdom
                  through sound doctrine, fellowship and holy living.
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
                  To be a holy and united church, firmly rooted in the truth of ELOHIM, shining as a light
                  to the nations and raising a generation that walks in righteousness, faithfulness and obedience
                  ready for the coming Messiah.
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
                A brief history of the Jerusalem Church of ELOHIM in Kenya (also known in some records as the Church of God Seventh Day – Jerusalem) is as follows:
The church traces its roots to the Church of God in Jerusalem, Israel. In 1959, a group of Kenyan Sabbath-keeping believers began corresponding with the Church of God headquarters in Jerusalem after receiving its Bible literature. They desired to learn more about its teachings and requested fellowship with the church. 
In August 1970, Elder A. M. Shoemaker, who had been sent from Jerusalem, Israel, visited Kenya. During this visit he baptized many believers and ordained 17 Kenyan ministers, marking the formal establishment of the Jerusalem Church of God in Kenya.
Following this foundation, the church spread rapidly to many parts of Kenya through local evangelism. It remained committed to observing the seventh-day Sabbath, keeping the biblical festivals, and teaching the Bible as its supreme authority. Over the years, the church established congregations across the country and later extended missionary work to neighboring countries such as Uganda, Tanzania, Rwanda, Burundi, Zambia, and the Democratic Republic of the Congo.
Google Sites +1
Today, the Jerusalem Church of God in Kenya continues to emphasize obedience to the Scriptures, the Ten Commandments, the seventh-day Sabbath, biblical holy days, and the hope of the coming Kingdom of Elohim.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The church derives its doctrines and spiritual guidance from the Jerusalem Church of Eloim – Israel, 
                reflecting a commitment to maintaining the original faith and practices as delivered from Jerusalem. 
                This aligns with the broader biblical pattern where the early assembly drew teaching and direction from 
                Jerusalem (Acts 2), a model still valued among similar faith communities today.
                Cogmers
                In its mission to expand the Kingdom, the church has extended its presence beyond Kenya, successfully establishing branches in:
                -Uganda
                -Rwanda.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Efforts are currently ongoing to establish the ministry in Burundi, as part of its regional expansion vision.
                The Jerusalem Church of Eloim – Kenya is also known for its strong commitment to nurturing different groups within the body of believers. 
                The church organizes annual conferences for youths and women, providing spiritual empowerment, teaching, and fellowship that strengthens the entire congregation.
                Since its founding, the church has remained steadfast in its mission to uphold holiness, unity, and the truth of Scripture, continuing to grow both 
                spiritually and numerically under the guidance of its leadership..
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
                  We believe in one God: Father, Son, and Holy Spirit.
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
