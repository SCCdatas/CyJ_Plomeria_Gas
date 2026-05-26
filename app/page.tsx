'use client'

import React, { useState, useEffect } from 'react'
import {
  Wrench,
  Flame,
  Droplet,
  ThermometerSun,
  Phone,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Coins,
  AlertTriangle,
  Sun,
  Moon,
  Menu,
  X,
  Award,
  ChevronDown
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import SwooshBackground from '@/components/ui-custom/SwooshBackground'
import QuoteCalculator from '@/components/ui-custom/QuoteCalculator'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const faqs = [
    {
      question: '¿Qué cobertura geográfica tienen tus servicios?',
      answer: 'Ofrecemos atención a domicilio en todo el Valle de Aburrá, incluyendo Medellín (Laureles, El Poblado, Belén, Conquistadores, La América, etc.), Envigado, Sabaneta, Itagüí, Bello y Copacabana.'
    },
    {
      question: '¿Los trabajos en redes de gas están garantizados y certificados?',
      answer: 'Sí. Todas las instalaciones de gas natural y reparaciones se realizan bajo estricto cumplimiento de las normas técnicas colombianas NTC 2505 y NTC 3631. El trabajo queda listo para que la entidad distribuidora realice la inspección y habilitación del servicio sin inconvenientes.'
    },
    {
      question: '¿Cómo funciona el cobro y presupuesto del servicio?',
      answer: 'Se coordina una visita técnica inicial de inspección en la que evaluamos físicamente la situación de la red, cañería o calentador. Posterior a esto, te entregamos un presupuesto cerrado con el costo justo. No hay tarifas ocultas ni recargos sorpresa.'
    },
    {
      question: '¿Qué hacer si sospecho de una fuga de gas en mi hogar?',
      answer: 'Cierra inmediatamente la llave de paso principal de gas, abre puertas y ventanas para ventilar el área, no enciendas luces, fósforos ni electrodomésticos, sal de la propiedad y comunícate de inmediato al celular 301 600 23 18 o a la línea de emergencias de tu proveedor de gas.'
    },
    {
      question: '¿Realizas mantenimiento a todas las marcas de calentadores?',
      answer: 'Sí, contamos con amplia experiencia en la instalación y servicio técnico de calentadores de paso y acumulación (a gas o eléctricos) de marcas líderes en el país como Haceb, Bosch, Challenger, Mabe, Rheem, entre otras.'
    }
  ]

  const trustBadges = [
    {
      icon: <Award className="w-6 h-6 text-brand-teal dark:text-brand-yellow" />,
      title: 'Técnico Certificado',
      description: 'Garantía de cumplimiento riguroso de las normativas de seguridad técnica NTC.'
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-teal dark:text-brand-yellow" />,
      title: 'Atención Inmediata',
      description: 'Llegamos rápido a tu hogar en Medellín y el Valle de Aburrá ante cualquier urgencia.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-teal dark:text-brand-yellow" />,
      title: 'Trabajo Garantizado',
      description: 'Utilizamos materiales premium (cobre, PE-AL-PE de alta resistencia) con respaldo escrito.'
    },
    {
      icon: <Coins className="w-6 h-6 text-brand-teal dark:text-brand-yellow" />,
      title: 'Precios Justos',
      description: 'Inspección técnica transparente y cotizaciones cerradas sin sorpresas de última hora.'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-lime selection:text-brand-teal">
      {/* 1. Header & Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/60 transition-all">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-brand-teal flex items-center justify-center text-white shadow-md shadow-brand-teal/20 transition-transform group-hover:scale-105">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-foreground flex items-center gap-1">
                CYJ <span className="text-brand-teal dark:text-brand-yellow font-medium">Plomería y Gas</span>
              </span>
              <p className="text-[10px] text-muted-foreground leading-none">Jair Cardona - Técnico Certificado</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#servicios" className="text-sm font-semibold text-muted-foreground hover:text-brand-teal transition-colors">Servicios</a>
            <a href="#perfil" className="text-sm font-semibold text-muted-foreground hover:text-brand-teal transition-colors">Nosotros</a>
            <a href="#cotizador" className="text-sm font-semibold text-muted-foreground hover:text-brand-teal transition-colors">Cotizar en Línea</a>
            <a href="#faqs" className="text-sm font-semibold text-muted-foreground hover:text-brand-teal transition-colors">Preguntas Frecuentes</a>
          </nav>

          {/* Theme Toggle & Contact Actions */}
          <div className="flex items-center gap-3">
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-all hover:bg-muted/80 focus:outline-none border border-border/50"
                aria-label="Cambiar tema de color"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-brand-yellow" /> : <Moon className="w-4 h-4 text-brand-teal" />}
              </button>
            )}

            <Button
              asChild
              className="hidden sm:flex bg-brand-teal text-white hover:bg-brand-teal/95 shadow-md shadow-brand-teal/10 gap-2 text-sm font-semibold"
            >
              <a href="https://wa.me/573016002318" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg md:hidden bg-muted hover:bg-muted/80 text-foreground transition-all border border-border/50"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-border/60 bg-background px-4 py-4 animate-fade-in space-y-3">
            <nav className="flex flex-col gap-3">
              <a
                href="#servicios"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold px-2 py-1.5 rounded hover:bg-muted text-foreground"
              >
                Servicios
              </a>
              <a
                href="#perfil"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold px-2 py-1.5 rounded hover:bg-muted text-foreground"
              >
                Nosotros
              </a>
              <a
                href="#cotizador"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold px-2 py-1.5 rounded hover:bg-muted text-foreground"
              >
                Cotizar en Línea
              </a>
              <a
                href="#faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold px-2 py-1.5 rounded hover:bg-muted text-foreground"
              >
                Preguntas Frecuentes
              </a>
            </nav>
            <div className="pt-2 border-t border-border/50 flex flex-col gap-2">
              <Button
                asChild
                className="w-full bg-brand-teal text-white hover:bg-brand-teal/95 py-2.5 justify-center flex gap-2 font-bold"
              >
                <a href="https://wa.me/573016002318" target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp Directo
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full justify-center flex gap-2 font-bold border-brand-blue/30 text-brand-blue hover:bg-brand-blue/5"
              >
                <a href="tel:+573016002318">
                  <Phone className="w-4 h-4" /> Llamar al Celular
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center py-20 bg-gradient-to-b from-brand-lime/10 via-background to-background dark:from-brand-lime/5 dark:via-background dark:to-background overflow-hidden">
        {/* SVG Swoosh Waves */}
        <SwooshBackground />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lime/15 dark:bg-brand-lime/10 border border-brand-lime/30 text-brand-teal dark:text-brand-yellow font-bold text-xs tracking-wider uppercase">
              <Award className="w-3.5 h-3.5" /> Técnico Gas y Plomería Certificado
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.1] sm:leading-[1.15]">
              Redes de Gas y Plomería{' '}
              <span className="bg-gradient-to-r from-brand-teal via-brand-blue to-brand-teal bg-clip-text text-transparent bg-size-200 animate-gradient">
                Seguras y Certificadas
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Instalaciones de redes de gas natural bajo norma técnica, mantenimiento de calentadores y plomería general. Soluciones profesionales a cargo de <strong className="text-brand-teal dark:text-brand-yellow font-extrabold">Jair Cardona</strong>. Confianza absoluta en Medellín y el Valle de Aburrá.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Button
                asChild
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-base px-8 py-6 rounded-xl shadow-lg shadow-[#25d366]/20 transition-all hover:scale-[1.03] flex items-center justify-center gap-2.5"
              >
                <a href="https://wa.me/573016002318" target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-5 h-5 fill-white" /> Cotizar por WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-blue/50 dark:text-brand-blue/90 font-bold text-base px-8 py-6 rounded-xl shadow-md transition-all hover:scale-[1.03] flex items-center justify-center gap-2.5"
              >
                <a href="tel:+573016002318">
                  <Phone className="w-5 h-5" /> Llamar al Celular
                </a>
              </Button>
            </div>

            {/* Alert / Warning Callout */}
            <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-foreground/80 inline-flex items-center gap-2 max-w-xl text-left">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <span>
                <strong>¿Sospecha de fuga de gas?</strong> Cierre la llave de paso de inmediato y llame al técnico de confianza al <strong>301 600 23 18</strong> para diagnóstico de seguridad urgente.
              </span>
            </div>
          </div>

          {/* Hero Form Preview / Image Decorative Box */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Ambient Background Lights */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-lime/20 to-brand-blue/20 dark:from-brand-lime/10 dark:to-brand-blue/10 blur-2xl rounded-3xl -z-10 transform scale-95" />
            
            {/* Quick Contact Card */}
            <div className="w-full max-w-sm rounded-2xl border border-border/80 dark:border-border/20 shadow-2xl bg-card/90 backdrop-blur-md p-6 sm:p-8 space-y-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-lime via-brand-blue to-brand-yellow" />
              
              <div className="w-16 h-16 rounded-full bg-brand-teal/10 dark:bg-brand-teal/20 flex items-center justify-center text-brand-teal dark:text-brand-yellow mx-auto">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-extrabold text-xl text-foreground">Garantía y Seguridad</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Todos nuestros servicios técnicos cuentan con garantía por escrito de materiales y mano de obra.
                </p>
              </div>

              <div className="pt-2 border-t border-border/50 space-y-3">
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                  <span className="text-muted-foreground">Cobertura</span>
                  <span className="text-foreground">Valle de Aburrá</span>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                  <span className="text-muted-foreground">Disponibilidad</span>
                  <span className="text-brand-teal font-bold dark:text-brand-yellow">Inmediata</span>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                  <span className="text-muted-foreground">Técnico</span>
                  <span className="text-foreground">Jair Cardona</span>
                </div>
              </div>

              <a
                href="#cotizador"
                className="block w-full py-3 rounded-xl bg-brand-teal text-white hover:bg-brand-teal/95 font-bold text-sm transition-all hover:shadow-md"
              >
                Iniciar Cotización Gratuita
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Badges Banner */}
      <section className="py-12 border-y border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, idx) => (
              <div key={idx} className="flex gap-4 items-start group">
                <div className="p-3 rounded-xl bg-card border border-border/60 dark:border-border/10 shadow-sm transition-transform group-hover:-translate-y-1">
                  {badge.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-foreground">{badge.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Grid Section */}
      <section id="servicios" className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/15 dark:bg-brand-blue/10 border border-brand-blue/30 text-brand-blue font-bold text-xs tracking-wider uppercase">
              Portafolio Técnico
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Servicios Especializados para tu Hogar y Comercio
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Solucionamos cualquier requerimiento de plomería, instalación de tuberías de gas certificadas y montaje técnico de calentadores de paso. Trabajo pulcro y profesional.
            </p>
          </div>

          {/* Services Cards Container */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Service 1: Gas Natural */}
            <Card className="flex flex-col h-full border-border/80 dark:border-border/20 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden bg-card/60 backdrop-blur-sm">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/gas_installation.png"
                  alt="Instalación de redes de gas natural"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-brand-blue/90 text-white shadow-md">
                  <Flame className="w-5 h-5" />
                </div>
              </div>
              <CardContent className="p-6 flex flex-col flex-grow space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-brand-blue transition-colors">
                  Instalación de Redes de Gas
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-grow">
                  Diseño, montaje y reparación de redes de gas natural y GLP en cobre o PE-AL-PE. Solucionamos problemas de fugas de gas, corrección de defectos tras inspecciones, cambios de válvulas y reguladores.
                </p>
                <div className="pt-4 border-t border-border/50 space-y-2">
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Certificación según NTC 2505
                  </span>
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Detección electrónica de fugas
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Service 2: Plomería */}
            <Card className="flex flex-col h-full border-border/80 dark:border-border/20 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden bg-card/60 backdrop-blur-sm">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/plumbing_service.png"
                  alt="Servicios de plomería general"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-brand-lime/90 text-brand-teal shadow-md">
                  <Droplet className="w-5 h-5" />
                </div>
              </div>
              <CardContent className="p-6 flex flex-col flex-grow space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-brand-lime transition-colors">
                  Plomería en General
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-grow">
                  Atención experta para destape de cañerías con sonda eléctrica, detección y reparación de humedades o filtraciones. Instalación de griferías premium, sanitarios, lavamanos y reparaciones hidráulicas en general.
                </p>
                <div className="pt-4 border-t border-border/50 space-y-2">
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Equipos con tecnología de punta
                  </span>
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Reparación de humedades y fugas
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Service 3: Calentadores */}
            <Card className="flex flex-col h-full border-border/80 dark:border-border/20 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden bg-card/60 backdrop-blur-sm">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/water_heater.png"
                  alt="Instalación y mantenimiento de calentadores"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-brand-yellow/90 text-brand-teal shadow-md">
                  <ThermometerSun className="w-5 h-5" />
                </div>
              </div>
              <CardContent className="p-6 flex flex-col flex-grow space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-brand-yellow transition-colors">
                  Instalación de Calentadores
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-grow">
                  Instalación técnica certificada, limpieza interna de quemadores y reparación de calentadores a gas o eléctricos. Ajustamos la combustión para evitar generación de monóxido de carbono (NTC 3631).
                </p>
                <div className="pt-4 border-t border-border/50 space-y-2">
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Mantenimiento multimarca certificado
                  </span>
                  <span className="text-xs font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Ajuste seguro de evacuación de gases
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 5. Professional Profile Section (Jair Cardona) */}
      <section id="perfil" className="py-24 bg-muted/30 border-y border-border/30 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-4xl">
          <div className="rounded-3xl border border-border/80 dark:border-border/10 bg-card/85 backdrop-blur-md overflow-hidden shadow-2xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Avatar / Brand Icon Circle */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-brand-lime via-brand-teal to-brand-blue p-1 shadow-xl">
                <div className="w-full h-full rounded-full bg-card flex flex-col items-center justify-center text-center">
                  <Wrench className="w-10 h-10 text-brand-teal mb-1" />
                  <span className="font-extrabold text-sm text-foreground">Jair Cardona</span>
                  <span className="text-[10px] text-muted-foreground font-semibold px-2 py-0.5 rounded bg-muted">Técnico Experto</span>
                </div>
              </div>
            </div>

            {/* Profile Bio */}
            <div className="md:col-span-8 space-y-5 text-center md:text-left">
              <span className="text-xs font-extrabold text-brand-teal dark:text-brand-yellow uppercase tracking-widest bg-brand-teal/10 px-3 py-1 rounded-full">
                Soporte y Garantía Profesional
              </span>
              <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                Sobre Jair Cardona
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                Tengo más de 10 años de experiencia prestando servicios residenciales y comerciales en plomería e instalaciones de gas en Medellín. Mi trabajo destaca por la pulcritud, el cumplimiento estricto de las normas técnicas y un trato transparente con cada cliente. Mi misión es brindar seguridad y tranquilidad a los hogares antioqueños.
              </p>
              
              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4">
                <a
                  href="tel:+573016002318"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-teal text-white hover:bg-brand-teal/95 font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Phone className="w-4 h-4" /> Llamar Directo
                </a>
                <a
                  href="https://wa.me/573016002318"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#25D366] text-[#25D366] hover:bg-[#25D366]/5 font-bold text-xs sm:text-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-[#25D366] text-transparent" /> Contactar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quote Form Section */}
      <section id="cotizador" className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-yellow/15 dark:bg-brand-yellow/10 border border-brand-yellow/30 text-brand-teal dark:text-brand-yellow font-bold text-xs tracking-wider uppercase">
              Cotizador Dinámico
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Calcula y Envía tu Presupuesto en Minutos
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Completa el asistente interactivo a continuación para armar tu cotización. Jair recibirá tus datos de forma ordenada por WhatsApp para brindarte atención personalizada inmediata.
            </p>
          </div>

          <QuoteCalculator />
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section id="faqs" className="py-24 bg-muted/20 border-t border-border/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-12">
          
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-lime/15 dark:bg-brand-lime/10 border border-brand-lime/30 text-brand-teal dark:text-brand-yellow font-bold text-xs tracking-wider uppercase">
              Preguntas Frecuentes
            </span>
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
              Resolver tus Dudas Técnicas de Forma Rápida
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl border border-border/80 dark:border-border/10 bg-card overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-sm sm:text-base text-foreground hover:bg-muted/40 transition-colors focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 ml-2 ${activeFaq === index ? 'rotate-180 text-brand-teal' : ''}`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${activeFaq === index ? 'max-h-[250px] border-t border-border/50' : 'max-h-0'}`}
                >
                  <p className="px-6 py-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer Section (No fixed landline phone!) */}
      <footer className="mt-auto bg-card border-t border-border/40 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Info Col */}
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <a href="#" className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded bg-brand-teal flex items-center justify-center text-white">
                <Wrench className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-foreground">
                CYJ <span className="text-brand-teal dark:text-brand-yellow font-medium">Plomería y Gas</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto md:mx-0 leading-relaxed">
              Servicios profesionales especializados en la instalación de redes de gas natural, plomería hidráulica general y reparación de calentadores. Máxima seguridad y cumplimiento normativo.
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} CYJ Plomería y Gas. Todos los derechos reservados.
            </p>
          </div>

          {/* Enlaces Rápidos Col */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-foreground">Navegación</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#servicios" className="text-muted-foreground hover:text-brand-teal transition-colors">Servicios</a>
              </li>
              <li>
                <a href="#perfil" className="text-muted-foreground hover:text-brand-teal transition-colors">Sobre Jair Cardona</a>
              </li>
              <li>
                <a href="#cotizador" className="text-muted-foreground hover:text-brand-teal transition-colors">Cotizar Servicio</a>
              </li>
              <li>
                <a href="#faqs" className="text-muted-foreground hover:text-brand-teal transition-colors">Preguntas Frecuentes</a>
              </li>
            </ul>
          </div>

          {/* Contact Col (NO landline number!) */}
          <div className="md:col-span-4 space-y-4 text-center md:text-left">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-foreground">Contacto Directo</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/573016002318"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2.5 text-xs sm:text-sm text-muted-foreground hover:text-[#25D366] transition-colors group"
              >
                <div className="w-7 h-7 rounded bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-3.5 h-3.5 fill-[#25D366]" />
                </div>
                <span>Celular/WhatsApp: <strong>301 600 23 18</strong></span>
              </a>

              <a
                href="tel:+573016002318"
                className="flex items-center justify-center md:justify-start gap-2.5 text-xs sm:text-sm text-muted-foreground hover:text-brand-blue transition-colors group"
              >
                <div className="w-7 h-7 rounded bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:scale-105 transition-transform">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>Llamar al Móvil: <strong>301 600 23 18</strong></span>
              </a>

              <div className="pt-2 border-t border-border/50 text-[10px] sm:text-xs text-muted-foreground">
                <p>📍 Medellín y todo el Valle de Aburrá (Envigado, Sabaneta, Itagüí, Bello).</p>
                <p className="mt-1">Técnico Certificado: <strong>Jair Cardona</strong></p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}