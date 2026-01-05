"use client";

import { GitHubActivity } from "@/components/github-activity";
import Expressicon from "@/components/icons/Expressicon";
import GithubIcon from "@/components/icons/GithubIcon";
import LangchainIcon from "@/components/icons/LangchainIcon";
import Mongoicon from "@/components/icons/Mongo-icon";
import Nexticon from "@/components/icons/Nexticon";
import NodeIcon from "@/components/icons/node-icon";
import ReactIcon from "@/components/icons/ReactIcon";
import TailwindIcon from "@/components/icons/TailwindIcon";
import TsIcon from "@/components/icons/TsIcon";
import VectorIcon from "@/components/icons/VectorIcon";
import KotlinIcon from "@/components/icons/KotlinIcon";
import JavaIcon from "@/components/icons/JavaIcon";
import AndroidStudioIcon from "@/components/icons/AndroidStudioIcon";
import GradleIcon from "@/components/icons/GradleIcon";
import GrafanaIcon from "@/components/icons/GrafanaIcon";
import FirebaseIcon from "@/components/icons/FirebaseIcon";
import AndroidSDKIcon from "@/components/icons/AndroidSDKIcon";
import PythonIcon from "@/components/icons/PythonIcon";
import JavaScriptIcon from "@/components/icons/JavaScriptIcon";
import DockerIcon from "@/components/icons/DockerIcon";
import SQLIcon from "@/components/icons/SQLIcon";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import CodeXmlIcon from "@/components/ui/code-xml-icon";
import GithubIconUI from "@/components/ui/github-icon";
import GmailIcon from "@/components/ui/gmail-icon";
import LinkedinIcon from "@/components/ui/linkedin-icon";
import TwitterXIcon from "@/components/ui/twitter-x-icon";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-8 sm:space-y-10 pt-10 sm:pt-5">
      {/* Hero */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-20 sm:size-28 md:size-32 border flex-shrink-0">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
            <div className="flex-col flex flex-1 space-y-2 sm:space-y-2.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight font-instrument"
                yOffset={8}
                text={DATA.name}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
                <div className="flex items-center gap-1.5 -mt-2">
                  <Link 
                    href={DATA.contact.social.X.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground text-sm hover:underline font-satoshi font-medium "
                  >
                    @{DATA.contact.social.X.url.replace('https://x.com/', '').replace('https://twitter.com/', '')}
                  </Link>
                  <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p className="max-w-[600px] text-sm sm:text-base md:text-lg leading-relaxed font-satoshi font-medium text-muted-foreground">
                  {DATA.about.split(/(Android Engineer|Kotlin|Java|AI)/i).map((part, index) => {
                    const isKeyword = /^(Android Engineer|Kotlin|Java|AI)$/i.test(part);
                    return isKeyword ? (
                      <span key={index} className="font-satoshi font-medium text-foreground">
                        {part}
                      </span>
                    ) : (
                      <span key={index}>{part}</span>
                    );
                  })}
                </p>
              </BlurFade>
            </div>
          </div>
        </div> 
      </section>
      {/* Social Links */}
      <section id="social-links">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {(['GitHub', 'LinkedIn', 'X', 'Email'] as const)
                .filter((name) => DATA.contact.social[name])
                .map((name) => {
                  const social = DATA.contact.social[name];
                  const IconComponent = 
                    name === 'GitHub' ? GithubIconUI :
                    name === 'LinkedIn' ? LinkedinIcon :
                    name === 'X' ? TwitterXIcon :
                    name === 'Email' ? GmailIcon :
                    null;
                  
                  const iconColor = 
                    name === 'LinkedIn' ? '#0077B5' :
                    name === 'Email' ? '#EA4335' :
                    'currentColor';
                  
                  const displayName = name === 'X' ? 'Twitter' : name === 'Email' ? 'Gmail' : name;
                  
                  return (
                    <Link
                      key={name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                    >
                      {IconComponent && (
                        <IconComponent 
                          size={26} 
                          color={iconColor}
                          className={name === 'LinkedIn' || name === 'Email' ? '' : 'text-foreground'} 
                        />
                      )}
                      <span className="font-satoshi font-medium text-muted-foreground text-base">{displayName}</span>
                    </Link>
                  );
                })}
            </div>
          </BlurFade>
        </div>
      </section>
      {/* Experience */}
      <section id="experience">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 3.5}>
            <h2 className="text-xl sm:text-2xl font-normal mb-6 sm:mb-8 font-instrument">Work Experience</h2>
            <div className="space-y-6">
              {DATA.experience.map((exp, idx) => (
                <div key={idx} className="relative flex gap-4 items-start">
                  {/* Timeline marker */}
                  <div className="relative z-10 flex-shrink-0 mt-0.5">
                    {exp.logoUrl ? (
                      <Image src={exp.logoUrl} alt={exp.company} width={50} height={50} className="object-contain" />
                    ) : (
                      <CodeXmlIcon size={20} color="currentColor" strokeWidth={2} className="text-muted-foreground" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-start justify-between gap-2 sm:gap-4">
                    <div className="flex-1">
                      <div className="font-semibold text-sm sm:text-base mb-1 font-satoshi">
                        {exp.companyUrl ? (
                          <Link href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            {exp.company}
                          </Link>
                        ) : (
                          exp.company
                        )}
                      </div>
                      <div className="text-muted-foreground text-xs sm:text-sm font-satoshi font-medium">
                        {exp.title}
                      </div>
                    </div>
                    <div className="text-left sm:text-right flex-shrink-0">
                      <div className="text-muted-foreground text-xs sm:text-sm font-satoshi font-medium">
                        {exp.start} – {exp.end}
                      </div>
                      {exp.location && (
                        <div className="text-muted-foreground text-xs sm:text-sm font-satoshi font-medium mt-1">
                          {exp.location}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <h2 className="text-xl sm:text-2xl font-normal mb-6 sm:mb-8 font-instrument">Skills</h2>
            <div className="flex flex-wrap gap-2.5">
              {DATA.skills.map((skill, id) => {
                const skillIcons: Record<string, React.ReactNode> = {
                  'MongoDB': <Mongoicon />,
                  'Express.js': <Expressicon />,
                  'React.js': <ReactIcon />,
                  'Node.js': <NodeIcon />,
                  'Next.js': <Nexticon />,
                  'LangChain': <LangchainIcon />,
                  'VectorDB': <VectorIcon />,
                  'TailwindCSS': <TailwindIcon />,
                  'Typescript': <TsIcon />,
                  'Git': <GithubIcon />,
                  'Kotlin': <KotlinIcon />,
                  'Java': <JavaIcon />,
                  'Android Studio': <AndroidStudioIcon />,
                  'Gradle': <GradleIcon />,
                  'Grafana': <GrafanaIcon />,
                  'Firebase': <FirebaseIcon />,
                  'Android SDK': <AndroidSDKIcon />,
                  'Python': <PythonIcon />,
                  'JavaScript': <JavaScriptIcon />,
                  'Docker': <DockerIcon />,
                  'SQL': <SQLIcon />,
                };
                const IconComponent = skillIcons[skill];
                return (
                  <BlurFade key={skill} delay={BLUR_FADE_DELAY * 6.5 + id * 0.05}>
                    <Badge variant="outline" className="text-xs sm:text-sm font-satoshi font-medium py-1.5 sm:py-2 px-3 sm:px-4 border-border/20 hover:border-border/40 transition-colors flex items-center gap-1.5 sm:gap-2">
                      {IconComponent && (
                        <span className="w-4 h-4 flex-shrink-0 [&>div]:w-full [&>div]:h-full [&>div>svg]:w-full [&>div>svg]:h-full [&>div>svg]:dark:brightness-0 [&>div>svg]:dark:invert">
                          {IconComponent}
                        </span>
                      )}
                      {!IconComponent && <span className="mr-2 text-base">💻</span>}
                      {skill}
                    </Badge>
                  </BlurFade>
                );
              })}
            </div>
          </BlurFade>
        </div>
      </section>
      {/* Projects */}
      <section id="projects">
        <div className="mx-auto w-full max-w-2xl">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl sm:text-2xl font-normal mb-6 sm:mb-8 font-instrument">Projects</h2>
          </BlurFade>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 8 + id * 0.05}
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
      {/* Divider */}
      <section>
        <div className="mx-auto w-full max-w-2xl">
          <div className="h-px bg-muted-foreground/20"></div>
        </div>
      </section>
    </main>
  );
}
