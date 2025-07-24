import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Image from 'next/image';
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      {/* Hero */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, ${DATA.name.split(" ")[0]} here`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div> 
      </section>
      {/* About */}
      <section id="about">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <h2 className="text-xl font-bold mb-2">About</h2>
            <p className="text-muted-foreground md:text-lg/relaxed">
              {DATA.about}
            </p>
          </BlurFade>
        </div>
      </section>
      {/* Education */}
      <section id="education">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold mb-4">Education</h2>
            <ul>
              {DATA.education.map((edu, idx) => (
                <li key={edu.school} className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    {edu.logoUrl && (
                      <Image src={edu.logoUrl} alt={edu.school} width={56} height={56} className="w-14 h-14 object-contain rounded bg-white p-1 border" />
                    )}
                    <div>
                      <div className="font-semibold text-lg">{edu.school}</div>
                      <div className="text-muted-foreground text-sm">{edu.degree}{edu.subtitle ? `, ${edu.subtitle}` : ""}</div>
                    </div>
                  </div>
                  <div className="text-muted-foreground text-base text-right min-w-[160px]">
                    {edu.start} - {edu.end} {edu.note && <span>{edu.note}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      {/* Projects */}
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  My Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Here is what I have been building recently. Project previews can include a video if provided.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 5 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      {/* Skills */}
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 7 + id * 0.05}>
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      {/* Connect on X */}
      <section id="connect-x">
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center md:px-6 w-full py-8">
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <Link href={DATA.contact.social.X.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline text-lg font-medium">
              Let&apos;s connect on X
            </Link>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
