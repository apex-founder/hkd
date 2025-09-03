import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  CheckCircle,
  ShoppingCart,
  TicketPercent,
  CalendarClock,
  Star,
  Megaphone,
  Repeat,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Index() {
  return (
    <div className="bg-soft-gradient">
      {/* Hero */}
      <section
        id="hero"
        className="container grid items-center justify-center gap-10 py-14 md:grid-cols-2 lg:py-24 scroll-mt-20"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-white/60 px-3 py-1 text-xs text-muted-foreground">
              <CheckCircle className="h-3.5 w-3.5 text-primary" />
              <p>WhatsApp Marketing para E-commerces</p>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Sabemos como transformar seu WhatsApp em uma máquina de vendas
              24/7
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              E podemos te mostrar isso na prática.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="h-10 px-4 sm:h-11 sm:px-6" asChild>
                <a href="https://api.whatsapp.com/send?phone=5548998421632&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20WhatsApp%20Marketing">
                  Agendar Demonstração
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="mx-auto flex w-full max-w-xl items-end justify-center gap-4">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F9be4f68247454781ad2cf28aeba07661%2Fd47305c64ebd4f899130ab6f6f0219bf?format=webp&width=800"
              alt="Mensagem de carrinho abandonado no WhatsApp"
              className="w-1/2 max-w-[260px] -translate-y-2 object-contain drop-shadow-xl"
              loading="eager"
            />
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F9be4f68247454781ad2cf28aeba07661%2F7ae502115bc545beb24b71a884f31569?format=webp&width=800"
              alt="Mensagem de reativação e desconto no WhatsApp"
              className="w-1/2 max-w-[260px] translate-y-1 object-contain drop-shadow-xl"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro tagline */}
      <div className="container text-center py-8">
        <p className="text-2xl font-semibold tracking-tight">
          A Hooked é uma assessoria no Brasil especializada em WhatsApp
          Marketing
        </p>
      </div>

      {/* Centered value block + CTA */}
      <section className="container py-12">
        <div className="mx-auto max-w-4xl rounded-2xl border bg-card p-10 text-center shadow-sm">
          <h2 className="text-2xl font-semibold md:text-3xl">
            <strong>
              Mais vendas. Mais previsibilidade. Menos dor de cabeça.
            </strong>
          </h2>
          <div className="mt-6 flex items-center justify-center">
            <Button asChild size="lg" className="h-11 px-6">
              <a href="https://api.whatsapp.com/send?phone=5548998421632&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20WhatsApp%20Marketing">
                Agendar Demonstração
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="container space-y-8 py-16 lg:py-24 scroll-mt-20"
      >
        <motion.div
          className="text-center space-y-1"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-[22px] font-bold tracking-tight leading-9">
            Nossa Estratégia para
          </h2>
          <h1 className="text-foreground mt-1 text-[26px] font-normal">
            <strong>Engajar, Converter, Fidelizar e Reativar clientes</strong>
          </h1>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 place-items-center md:place-items-stretch">
          <FeatureCard
            icon={<CheckCircle className="h-6 w-6 text-primary" />}
            title="Alguém visita sua loja → entra automaticamente no WhatsApp"
            desc="Converta visitantes em conversas 1:1 com automação de entrada e segmentação inteligente."
          />
          <FeatureCard
            icon={<ShoppingCart className="h-6 w-6 text-primary" />}
            title="Abandona o carrinho → recebe mensagem em segundos"
            desc="Automação de recuperação com mensagens personalizadas e links diretos para finalizar a compra."
          />
          <FeatureCard
            icon={<TicketPercent className="h-6 w-6 text-primary" />}
            title="Compra um produto → já recebe desconto para próxima compra"
            desc="Upsell e cross-sell automatizados aumentam o ticket médio e a recorrência."
          />
          <FeatureCard
            icon={<CalendarClock className="h-6 w-6 text-primary" />}
            title="Fica 60 dias sem comprar → campanha especial é disparada"
            desc="Reative clientes com campanhas sazonais e ofertas sob medida."
          />
          <FeatureCard
            icon={<Megaphone className="h-6 w-6 text-primary" />}
            title="Campanhas segmentadas → engajamento em massa com personalização"
            desc="Envie campanhas com segmentação por comportamento e preferências para maximizar a conversão."
          />
          <FeatureCard
            icon={<Repeat className="h-6 w-6 text-primary" />}
            title="Pós‑compra → acompanhamento automático de satisfação"
            desc="Colete feedback, incentive avaliações e estimule recompra de forma automática."
          />
        </div>
      </section>

      <div className="mt-12 text-center">
        <h3 className="text-[20px] font-semibold leading-7 text-[#9b9b9b]">
          Resultado:
        </h3>
        <p className="mt-1 pr-4 sm:pr-0 text-[24px] font-semibold text-foreground">
          Suas vendas acontecem sozinhas, sem você precisar fazer nada.
        </p>
      </div>

      <section id="faq" className="container py-16 lg:py-24 scroll-mt-20">
        <div className="text-center text-3xl font-bold leading-9">
          Perguntas Frequentes
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((qa) => (
              <AccordionItem key={qa.q} value={qa.q}>
                <AccordionTrigger className="text-left text-base md:text-lg">
                  {qa.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <p className="whitespace-pre-line leading-relaxed">{qa.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="bg-cta-gradient scroll-mt-20">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 lg:py-24">
          <div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Pronto para acelerar suas vendas?
            </h3>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Agende uma demonstração para ver como o WhatsApp Marketing pode
              transformar o desempenho do seu e-commerce.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-11 px-6" asChild>
                <a href="https://api.whatsapp.com/send?phone=5548998421632&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20WhatsApp%20Marketing">
                  Agendar Demonstração
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-11 px-6" asChild>
                <a href="https://api.whatsapp.com/send?phone=5548998421632&text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20WhatsApp%20Marketing">
                  Learn More
                </a>
              </Button>
            </div>
          </div>
          <div />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <Card className="h-full">
        <CardHeader>
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            {icon}
          </div>
          <CardTitle className="text-base md:text-lg">{title}</CardTitle>
          <CardDescription>{desc}</CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}

function Step({
  index,
  title,
  desc,
}: {
  index: number;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <Card className="h-full">
        <CardHeader>
          <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {index}
          </div>
          <CardTitle className="text-base md:text-lg">{title}</CardTitle>
          <CardDescription>{desc}</CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
}: {
  name: string;
  role: string;
  quote: string;
}) {
  return (
    <div className="h-full p-2">
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-semibold text-primary">
              {initials(name)}
            </div>
            <div>
              <p className="text-sm font-medium">{name}</p>
              <p className="text-xs text-muted-foreground">{role}</p>
            </div>
            <div className="ml-auto flex items-center gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            “{quote}”
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function ChatBubble({ align = "left", tone = "neutral" as const }) {
  const isLeft = align === "left";
  const classes = isLeft
    ? "self-start bg-slate-100 text-slate-700"
    : tone === "primary"
      ? "self-end bg-primary text-primary-foreground"
      : "self-end bg-slate-200 text-slate-700";
  return (
    <div
      className={
        "mx-6 flex max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm " +
        classes
      }
    >
      <div>
        {isLeft
          ? "Olá! Precisa de ajuda para finalizar sua compra?"
          : "Claro! Posso te enviar um link com desconto de 10%."}
      </div>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const TESTIMONIALS = [
  {
    name: "Mariana Souza",
    role: "CMO, Loja Viva",
    quote:
      "Em 30 dias, nossa taxa de recuperação de carrinho subiu e o faturamento cresceu 28%. O WhatsApp virou nosso melhor canal.",
  },
  {
    name: "Paulo Andrade",
    role: "Head de Growth, ShopMais",
    quote:
      "As automações pós-compra aumentaram a recompra e reduziram o CAC. Execução simples e resultados rápidos.",
  },
  {
    name: "Bianca Lima",
    role: "Founder, Casa & Estilo",
    quote:
      "Simplesmente funciona. O time configurou tudo e já sentimos o impacto nas conversões e na retenção.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Como o WhatsApp Marketing pode aumentar as vendas do meu e-commerce?",
    a: `O WhatsApp Marketing oferece soluções como recuperação de carrinho abandonado, campanhas segmentadas e automações de pós-compra para impulsionar as vendas, aumentar a retenção e atrair novos clientes no seu e-commerce. Com automações inteligentes, mensagens personalizadas e comunicação direta, seu e-commerce pode reduzir a dependência de anúncios caros e fidelizar consumidores de forma mais eficiente.`,
  },
  {
    q: "Como a recuperação de carrinho abandonado pode aumentar minha taxa de conversão?",
    a: `A recuperação de carrinho abandonado é um sistema automático que envia mensagens personalizadas via WhatsApp para clientes que adicionaram produtos no carrinho mas não finalizaram a compra. Essa estratégia melhora a recorrência no seu e-commerce e reduz a taxa de abandono de carrinho, criando um ciclo de vendas mais frequente e aumentando sua receita em até 30%.`,
  },
  {
    q: "Como as automações do WhatsApp podem melhorar meu relacionamento com clientes?",
    a: `As automações do WhatsApp permitem comunicação direta e personalizada com seus clientes, baseada no comportamento de navegação e histórico de compras. Isso significa que seu e-commerce pode enviar ofertas personalizadas, aumentando a conversão e otimizando o relacionamento com cada cliente, reduzindo custos de aquisição (CAC) e aumentando o lifetime value.`,
  },
  {
    q: "Como as automações do WhatsApp ajudam na fidelização de clientes?",
    a: `Ao utilizar mensagens pós-compra automáticas, ofertas personalizadas e campanhas de reativação, o WhatsApp Marketing melhora a experiência do cliente e incentiva a retenção. Isso reduz a dependência de grandes descontos para atrair clientes, tornando sua estratégia de fidelização mais sustentável e lucrativa, com aumento de até 35% nas compras recorrentes.`,
  },
  {
    q: "O WhatsApp Marketing é compatível com qualquer plataforma de e-commerce?",
    a: `Sim! O WhatsApp Marketing pode ser integrado às principais plataformas de e-commerce do mercado, como Shopify, WooCommerce, VTEX, Magento e outras, garantindo uma implementação ágil e eficaz. Nossa equipe configura toda a integração técnica para você.`,
  },
  {
    q: "Como posso medir os resultados do WhatsApp Marketing no meu e-commerce?",
    a: `Com nosso sistema, você acompanha métricas essenciais como aumento da taxa de recuperação de carrinho, ticket médio, conversão de campanhas, ROI e lifetime value dos clientes. Esses dados permitem otimizar estratégias e maximizar o desempenho do seu e-commerce através de relatórios automáticos e dashboard em tempo real.`,
  },
  {
    q: "Como posso começar a usar o WhatsApp Marketing no meu e-commerce?",
    a: `Para implementar as automações do WhatsApp no seu e-commerce, clique no botão do WhatsApp desta página e agende uma demonstração. Nossa equipe analisará sua loja e criará estratégias personalizadas para aumentar suas vendas e fidelizar clientes através do canal mais usado pelos brasileiros.`,
  },
  {
    q: "Preciso ter conhecimento técnico para usar o sistema?",
    a: `Não! Fazemos toda a implementação técnica para você. Isso inclui configuração do WhatsApp Business API, integração com sua plataforma, criação de todas as automações e treinamento completo. Você só precisa aprovar as mensagens e acompanhar os resultados pelo nosso dashboard.`,
  },
];
