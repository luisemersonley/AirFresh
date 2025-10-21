import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import QRCode from "qrcode";
import { CheckCircle, Wrench, Wind, Radio, Zap, Shield, Phone, MessageCircle, FileText, Sparkles } from "lucide-react";

/*
AirFresh Tailwind/shadcn theme (JSON reference)
{
  "name": "airfresh",
  "colors": {
    "primary": "#4182B0",
    "primary-hover": "#3B6686",
    "primary-foreground": "#FFFFFF",
    "foreground": "#2C4F68",
    "muted": "#529CCD",
    "background": "#FFFFFF",
    "card": "#FFFFFF",
    "border": "#E5EEF5"
  }
}
*/

// CSS variables for the brand palette
const PaletteVars = () => (
  <style>{`
    :root{
      --af-900:#2C4F68; /* headings / dark bg */
      --af-700:#3B6686; /* hover */
      --af-500:#4182B0; /* primary buttons */
      --af-300:#529CCD; /* accents */
      --af-border:#E5EEF5; /* subtle borders */
    }
  `}</style>
);

const AREAS = [
  {
    id: "energia",
    name: "Energía",
    icon: Zap,
    pitch: "Disponibilidad y calidad de suministro AC/DC para sites y plantas.",
    bullets: [
      "Ingeniería y auditoría: selectividad, cortocircuito, puesta a tierra",
      "EPC de tableros, UPS/TVSS, rectificadores y bancos de baterías",
      "O&M 24/7 y pruebas de puesta en servicio"
    ],
    details: [
      "Levantamiento eléctrico y mapeo de cargas críticas",
      "Cálculo de caída de tensión, factor de demanda y coordinación de protecciones",
      "Descarga controlada de bancos, megado, QA/QC y as‑built"
    ]
  },
  {
    id: "climatizacion",
    name: "Climatización",
    icon: Wind,
    pitch: "Control térmico confiable y eficiencia en salas técnicas e industria.",
    bullets: [
      "Cálculo ASHRAE y selección VRF/minisplit/precisión",
      "Instalación con vacío profundo, aislamientos y sellado",
      "PM profundo, ventilación forzada y calidad de aire"
    ],
    details: [
      "BMS básico, economizadores y free‑cooling",
      "EER/COP/SEER y plan de ahorro energético",
      "Setpoint ±1.5 °C y disponibilidad HVAC ≥ 99%"
    ]
  },
  {
    id: "transmision",
    name: "Transmisión (Telecom)",
    icon: Radio,
    pitch: "Transporte por microondas y fibra óptica + energía DC asociada.",
    bullets: [
      "Survey LoS y diseño FO (rutas, ODF, presupuestos)",
      "Implementación: antenas, alineación, empalmes/fusiones, OTDR",
      "O&M de rectificadores DC, limpieza óptica y pruebas BER"
    ],
    details: [
      "Certificación OTDR bidireccional y powermeter",
      "Ordenamiento de racks/gabinetes y puesta a tierra",
      "Disponibilidad de transporte ≥ 99.7%"
    ]
  },
  {
    id: "lmt",
    name: "Líneas de Media Tensión (LMT)",
    icon: Wrench,
    pitch: "Ingeniería, EPC y O&M para líneas/cables 10–33 kV y subestaciones.",
    bullets: [
      "Topografía con dron, trazado y servidumbres",
      "Cálculo flecha/tensión, ampacidad y BIL",
      "Inspecciones, termografía IR y VLF/Tan δ en cables MT"
    ],
    details: [
      "Seccionadores, reconectadores, TC/TP y pararrayos",
      "Gestión de vegetación y corrección de herrajes",
      "SLA con MTTA/ETTR por zona (personalizable)"
    ]
  }
];

const Feature = ({ text }: { text: string }) => (
  <div className="flex items-start gap-2"><CheckCircle className="h-4 w-4 mt-1" /><span>{text}</span></div>
);

const Header = () => (
  <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b" style={{borderColor:'var(--af-border)'}}>
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Sparkles className="h-6 w-6" />
        <div className="font-bold text-lg" style={{color:'var(--af-900)'}}>AirFresh EIRL</div>
        <span className="hidden md:inline text-sm text-gray-500">Expertos en climatización, energía y telecomunicaciones</span>
      </div>
      <div className="flex items-center gap-2">
        <a href="https://wa.me/51984587589" target="_blank" rel="noreferrer">
          <Button className="rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white">WhatsApp</Button>
        </a>
        <a href="#cotiza">
          <Button variant="secondary" className="rounded-2xl border border-[var(--af-500)] text-[var(--af-500)] hover:text-white hover:bg-[var(--af-700)]">Cotiza ahora</Button>
        </a>
      </div>
    </div>
  </header>
);

const Hero = ({ qr }: { qr: string }) => (
  <section className="bg-gradient-to-br from-white to-slate-50">
    <div className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight" style={{color:'var(--af-900)'}}>Continuidad operativa para infraestructura crítica</h1>
        <p className="mt-4 text-slate-600 text-lg">Diseñamos, construimos y mantenemos sistemas de <b>Energía</b>, <b>Climatización</b>, <b>Transmisión</b> y <b>LMT</b> con seguridad, calidad y trazabilidad.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#areas"><Button className="rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white">Ver servicios</Button></a>
          <a href="#casos"><Button variant="outline" className="rounded-2xl border-[var(--af-500)] text-[var(--af-500)] hover:bg-[var(--af-700)] hover:text-white">Casos y KPIs</Button></a>
        </div>
        <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-slate-700">
          {["IPERC, ATS, LOTO y altura","QA/QC con evidencia geográfica","Respuesta 24/7","Reportes con KPIs claros"].map((t)=>(
            <li key={t} className="flex items-start gap-2"><Shield className="h-4 w-4 mt-1"/><span>{t}</span></li>
          ))}
        </ul>
      </div>
      <Card className="border-dashed" style={{borderColor:'var(--af-border)'}}>
        <CardHeader>
          <CardTitle>Agenda un diagnóstico técnico</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-slate-700">
            <Feature text="Levantamiento rápido + plan de acción" />
            <Feature text="Hitos, ITPs y cronograma claro" />
            <Feature text="Propuesta con KPIs de disponibilidad" />
          </ul>
          <a href="https://wa.me/51984587589" target="_blank" rel="noreferrer" className="block mt-6">
            <Button className="w-full rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white"><Phone className="mr-2 h-4 w-4"/>Escríbenos por WhatsApp</Button>
          </a>
          {qr && (
            <div className="mt-4 flex items-center gap-3">
              <img src={qr} alt="WhatsApp 984 587 589" className="h-24 w-24 rounded-md border" />
              <div className="text-sm text-slate-600 leading-snug">Escanéame para WhatsApp<br/><b>984 587 589</b></div>
            </div>
          )}
          <p className="mt-3 text-xs text-slate-500">Política: sin trabajos live‑line ni ensayos de DP/corona/RFI.</p>
        </CardContent>
      </Card>
    </div>
  </section>
);

const Areas = () => {
  const [active, setActive] = useState("energia");
  return (
    <section id="areas" className="py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color:'var(--af-900)'}}>Áreas de servicio</h2>
          <Tabs value={active} onValueChange={setActive} className="hidden md:block">
            <TabsList className="rounded-2xl">
              {AREAS.map(a => (<TabsTrigger key={a.id} value={a.id}>{a.name}</TabsTrigger>))}
            </TabsList>
          </Tabs>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {AREAS.map((area) => (
            <motion.div key={area.id} layout initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}}>
              <Card className={active===area.id?"ring-2":""} style={active===area.id?{boxShadow:'0 0 0 2px var(--af-300)'}:{}}>
                <CardHeader className="flex flex-row items-center gap-3">
                  <area.icon className="h-6 w-6"/>
                  <CardTitle>{area.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  <p className="text-slate-700">{area.pitch}</p>
                  <div className="grid gap-2">
                    {area.bullets.map((b)=>(<Feature key={b} text={b}/>))}
                  </div>
                  <Accordion type="single" collapsible className="mt-2">
                    <AccordionItem value="detalles">
                      <AccordionTrigger>Detalles técnicos</AccordionTrigger>
                      <AccordionContent>
                        <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                          {area.details.map(d=> (<li key={d}>{d}</li>))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  <div className="pt-2 flex gap-2">
                    <a href="#cotiza"><Button className="rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white">Solicitar cotización</Button></a>
                    <a href="https://wa.me/51984587589" target="_blank" rel="noreferrer"><Button variant="secondary" className="rounded-2xl border-[var(--af-500)] text-[var(--af-500)] hover:bg-[var(--af-700)] hover:text-white">Hablar ahora</Button></a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Casos = () => (
  <section id="casos" className="py-14 bg-slate-50">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{color:'var(--af-900)'}}>Casos rápidos y KPIs</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {[{
          title: "LMT — Recuperación post‑tormenta",
          points: ["MTTA 2 h urbano", "ETTR 10 h crítico", "Disponibilidad ≥ 99.5%"]
        },{
          title: "Transmisión — FO + Microondas",
          points: ["OTDR bidireccional OK", "Throughput validado", "0 fallas repetitivas/mes"]
        },{
          title: "Energía — Normalización de tableros",
          points: ["THD < 5%", "Selectividad documentada", "QA/QC + as‑built"]
        }].map(card => (
          <Card key={card.title}>
            <CardHeader><CardTitle>{card.title}</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-2 text-slate-700">
                {card.points.map(p => (<Feature key={p} text={p}/>))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const Cotiza = ({ qr }: { qr: string }) => (
  <section id="cotiza" className="py-14 bg-white">
    <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold" style={{color:'var(--af-900)'}}>¿Listo para empezar?</h2>
        <p className="mt-2 text-slate-700">Cuéntanos el tramo, ubicación y urgencia. Te devolvemos una propuesta con hitos, cronograma y KPIs de disponibilidad.</p>
        <ul className="mt-4 grid gap-2 text-slate-700">
          <Feature text="Diagnóstico inicial sin costo"/>
          <Feature text="Plan de trabajo con ITPs y recursos"/>
          <Feature text="Reporte ejecutivo para gerencia"/>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://wa.me/51984587589" target="_blank" rel="noreferrer"><Button className="rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white"><MessageCircle className="mr-2 h-4 w-4"/> WhatsApp</Button></a>
          <a href="#"><Button variant="outline" className="rounded-2xl border-[var(--af-500)] text-[var(--af-500)] hover:bg-[var(--af-700)] hover:text-white"><FileText className="mr-2 h-4 w-4"/> Descargar one‑pager</Button></a>
        </div>
        {qr && (
          <div className="mt-4 flex items-center gap-3">
            <img src={qr} alt="WhatsApp 984 587 589" className="h-24 w-24 rounded-md border" />
            <div className="text-sm text-slate-600 leading-snug">Escanéame para WhatsApp<br/><b>984 587 589</b></div>
          </div>
        )}
        <p className="mt-3 text-xs text-slate-500">Política: sin trabajos live‑line ni ensayos de DP/corona/RFI.</p>
      </div>
      <Card>
        <CardHeader><CardTitle>Brief rápido</CardTitle></CardHeader>
        <CardContent>
          <form className="grid gap-3">
            <div className="grid md:grid-cols-2 gap-3">
              <input className="border rounded-xl px-3 py-2" placeholder="Empresa"/>
              <input className="border rounded-xl px-3 py-2" placeholder="Contacto"/>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <input className="border rounded-xl px-3 py-2" placeholder="Correo"/>
              <input className="border rounded-xl px-3 py-2" placeholder="Teléfono"/>
            </div>
            <textarea className="border rounded-xl px-3 py-2" rows={4} placeholder="Cuéntanos el tramo, ubicación, criticidad y ventanas…"/>
            <Button className="rounded-2xl bg-[var(--af-500)] hover:bg-[var(--af-700)] text-white">Enviar</Button>
            <p className="text-xs text-slate-500">*Este formulario es demostrativo; conecta tu propio endpoint/Sheet.</p>
          </form>
        </CardContent>
      </Card>
    </div>
  </section>
);

const Footer = () => (
  <footer className="text-slate-100" style={{backgroundColor:'var(--af-900)'}}>
    <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-6">
      <div>
        <div className="font-bold text-lg">AirFresh EIRL</div>
        <p className="text-sm mt-2 text-slate-300">Expertos en climatización, energía y telecomunicaciones.</p>
        <p className="text-sm mt-1 text-slate-400">Política técnica: sin live‑line · sin DP/corona/RFI.</p>
      </div>
      <div className="md:text-right">
        <p className="text-sm">WhatsApp/Teléfono: <b>984 587 589 · 931 612 206</b></p>
      </div>
    </div>
    <a href="https://wa.me/51984587589" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6">
      <Button className="rounded-full h-12 w-12 p-0 shadow-lg bg-[var(--af-500)] hover:bg-[var(--af-700)]"><MessageCircle /></Button>
    </a>
  </footer>
);

export default function AirFreshMicrosite() {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  useEffect(() => {
    QRCode.toDataURL("https://wa.me/51984587589", { width: 160, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, []);

  return (
    <div className="font-sans">
      <PaletteVars />
      <Header />
      <Hero qr={qrDataUrl} />
      <Areas />
      <Casos />
      <Cotiza qr={qrDataUrl} />
      <Footer />
    </div>
  );
}
