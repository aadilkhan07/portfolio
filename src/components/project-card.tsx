import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <Card
      className={
        "flex flex-col overflow-hidden border hover:shadow-lg transition-all duration-300 ease-out w-full group"
      }
    >
      <Link
        href={href || "#"}
        className={cn("block cursor-pointer w-full overflow-hidden", className)}
      >
        {video && (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        {image && (
          <div className="relative w-full h-48 overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        {!video && !image && (
          <div className="w-full h-48 bg-muted flex items-center justify-center">
            <span className="text-muted-foreground text-sm">No media available</span>
          </div>
        )}
      </Link>
      <div className="flex flex-col flex-1">
        <CardHeader className="px-4 py-3">
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-lg font-semibold font-satoshi group-hover:text-foreground transition-colors leading-tight">{title}</CardTitle>
              <time className="font-satoshi font-medium text-xs text-muted-foreground whitespace-nowrap flex-shrink-0">{dates}</time>
            </div>
            <div className="hidden font-sans text-xs underline print:visible">
              {link?.replace("https://", "").replace("www.", "").replace("/", "")}
            </div>
            <Markdown className="prose max-w-full text-pretty font-satoshi font-medium text-xs text-muted-foreground leading-relaxed dark:prose-invert">
              {description}
            </Markdown>
          </div>
        </CardHeader>
        <CardContent className="px-4 py-2 flex flex-col flex-1">
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags?.map((tag) => (
                <Badge
                  className="px-2 py-0.5 text-[10px] font-satoshi font-medium"
                  variant="secondary"
                  key={tag}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
        {links && links.length > 0 && (
          <CardFooter className="px-4 pb-3 pt-2">
            <div className="flex flex-row flex-wrap items-center gap-1.5">
              {links?.map((link, idx) => (
                <Link href={link?.href} key={idx} target="_blank" rel="noopener noreferrer">
                  <Badge key={idx} className="flex gap-1 px-2 py-1 text-[10px] font-satoshi font-medium hover:opacity-80 transition-opacity">
                    {link.icon}
                    {link.type}
                  </Badge>
                </Link>
              ))}
            </div>
          </CardFooter>
        )}
      </div>
    </Card>
  );
}
