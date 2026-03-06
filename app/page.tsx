import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconArrowUpRight, IconMail, IconCode, IconRobot, IconCloud, IconRocket } from "@tabler/icons-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import { FadeIn } from "@/components/fade-in"

const projects = [
  {
    title: "Shopify MCP Server",
    description: "An MCP server that lets AI agents interact with Shopify stores — managing products, orders, and customers through natural language.",
    tags: ["MCP", "AI Agents", "Shopify", "TypeScript"],
    link: "https://glama.ai/mcp/servers/@rezapex/shopify-mcp-server-main",
  },
  {
    title: "LLM Observability Platform",
    description: "Built tooling for monitoring LLM reliability, token usage, and response quality across production agent workflows.",
    tags: ["LLM Ops", "Observability", "RAG", "Python"],
    link: "#",
  },
  {
    title: "Crypto Backend Infrastructure",
    description: "Scaled backend systems and SRE practices for Bakkt's crypto platform, supporting millions of crypto-enabled accounts.",
    tags: ["SRE", "Fintech", "AWS", "Distributed Systems"],
    link: "#",
  },
]

export default function Page() {
  return (
    <div className="mx-auto min-h-svh max-w-2xl px-6 pt-4 pb-16">
      {/* Nav */}
      <nav className="mb-12 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 text-sm tracking-tight">
          <Image src="/icon.svg" alt="RJ" width={24} height={24} />
          <span className="tracking-wide">reza<span className="font-bold">jafar</span></span>
        </a>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/creativerezz" target="_blank" rel="noopener noreferrer">
              <IconBrandGithub className="size-4" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://linkedin.com/in/rezajafar" target="_blank" rel="noopener noreferrer">
              <IconBrandLinkedin className="size-4" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://x.com/creativerezz" target="_blank" rel="noopener noreferrer">
              <IconBrandX className="size-4" />
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero */}
      <section className="mb-16">
        <FadeIn>
          <div className="mb-6 flex items-center gap-5">
            <Image
              src="/avatar.png"
              alt="Reza Jafar"
              width={72}
              height={72}
              className="rounded-full"
              priority
            />
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              I orchestrate agents that<br />build the future.
            </h1>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="mb-6 max-w-lg text-muted-foreground">
            Reza Jafar. SRE turned AI engineer. From scaling cloud infra at AWS
            and fintech backends at Bakkt to building reliable agentic systems — I
            make things work, then make them think.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex gap-3">
            <Button asChild>
              <a href="#contact">
                <IconMail className="size-4" />
                Get in touch
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/llms.txt">llms.txt</a>
            </Button>
          </div>
        </FadeIn>
      </section>

      <Separator className="mb-12" />

      {/* About */}
      <section className="mb-14">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">About</h2>
        <p className="mb-6 text-muted-foreground">
          Started in cloud infrastructure at AWS, moved into backend and SRE
          at Apex/Bakkt in fintech, then went deep on LLM observability and
          reliability. Now I design agent architectures, build toolchains,
          and ship software that reasons.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-lg border p-4">
            <IconCloud className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium">Cloud & SRE</p>
              <p className="text-xs text-muted-foreground">AWS, infra, reliability</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border p-4">
            <IconRobot className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium">AI Agents</p>
              <p className="text-xs text-muted-foreground">RAG, orchestration, LLM ops</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border p-4">
            <IconCode className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium">Backend</p>
              <p className="text-xs text-muted-foreground">APIs, systems, fintech</p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mb-12" />

      {/* Projects */}
      <section id="projects" className="mb-14 scroll-mt-8">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">Projects</h2>
        <div className="grid gap-4">
          {projects.map((project) => (
            <a key={project.title} href={project.link} className="group">
              <Card className="transition-colors hover:bg-muted/50">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{project.title}</CardTitle>
                      <CardDescription className="mt-1">{project.description}</CardDescription>
                    </div>
                    <IconArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </section>

      <Separator className="mb-12" />

      {/* Contact */}
      <section id="contact" className="mb-14 scroll-mt-8">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">Contact</h2>
        <p className="mb-6 text-muted-foreground">
          Got an idea worth building? Let's talk.
        </p>
        <Button asChild>
          <a href="mailto:admin@rezajafar.com">
            <IconMail className="size-4" />
            admin@rezajafar.com
          </a>
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t pt-8 text-center text-xs text-muted-foreground">
        <p className="tracking-wide">reza<span className="font-bold">jafar</span>.</p>
      </footer>
    </div>
  )
}
