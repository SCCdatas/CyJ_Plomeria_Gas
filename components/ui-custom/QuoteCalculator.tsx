'use client'

import React, { useState } from 'react'
import { Flame, Droplet, ThermometerSun, ArrowRight, ArrowLeft, MessageSquare, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type ServiceType = 'gas' | 'plomeria' | 'calentadores' | null

interface SubServiceOption {
  id: string
  label: string
  estimatedCost?: string
}

export default function QuoteCalculator() {
  const [step, setStep] = useState<number>(1)
  const [service, setService] = useState<ServiceType>(null)
  const [selectedSubServices, setSelectedSubServices] = useState<string[]>([])
  const [details, setDetails] = useState<string>('')
  const [name, setName] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [barrio, setBarrio] = useState<string>('')

  const subServices: Record<NonNullable<ServiceType>, SubServiceOption[]> = {
    gas: [
      { id: 'nueva_red', label: 'Instalación de Red Nueva (Cobre/PE-AL-PE)', estimatedCost: 'A convenir' },
      { id: 'fuga', label: 'Detección y Reparación de Fuga de Gas', estimatedCost: 'Desde $80.000 COP' },
      { id: 'mantenimiento_gas', label: 'Mantenimiento Preventivo de Red', estimatedCost: 'Desde $60.000 COP' },
      { id: 'valvula_regulador', label: 'Cambio de Válvula o Regulador', estimatedCost: 'Desde $50.000 COP' },
      { id: 'otro_gas', label: 'Otro servicio de gas natural', estimatedCost: 'A convenir' },
    ],
    plomeria: [
      { id: 'humedad', label: 'Detección de Humedades y Filtraciones', estimatedCost: 'Desde $90.000 COP' },
      { id: 'destape', label: 'Destape de Cañerías con Sonda', estimatedCost: 'Desde $70.000 COP' },
      { id: 'griferia', label: 'Instalación de Grifería, Sanitarios o Lavamanos', estimatedCost: 'Desde $50.000 COP' },
      { id: 'reparacion_tubo', label: 'Reparación de Tuberías Rota o Dañada', estimatedCost: 'Desde $60.000 COP' },
      { id: 'otro_plomeria', label: 'Otro servicio de plomería general', estimatedCost: 'A convenir' },
    ],
    calentadores: [
      { id: 'instalar_calentador', label: 'Instalación de Calentador Nuevo (Gas/Elec)', estimatedCost: 'Desde $120.000 COP' },
      { id: 'mantenimiento_calentador', label: 'Mantenimiento y Limpieza de Calentador', estimatedCost: 'Desde $80.000 COP' },
      { id: 'reparar_calentador', label: 'Reparación de Calentador (No calienta/Tiene fuga)', estimatedCost: 'Desde $90.000 COP' },
      { id: 'otro_calentador', label: 'Otro servicio de calentadores', estimatedCost: 'A convenir' },
    ],
  }

  const handleServiceSelect = (selected: ServiceType) => {
    setService(selected)
    setSelectedSubServices([])
    setStep(2)
  }

  const toggleSubService = (id: string) => {
    if (selectedSubServices.includes(id)) {
      setSelectedSubServices(selectedSubServices.filter(item => item !== id))
    } else {
      setSelectedSubServices([...selectedSubServices, id])
    }
  }

  const handleNextStep = () => {
    if (step === 2) {
      setStep(3)
    }
  }

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const sendWhatsApp = () => {
    if (!name || !phone || !barrio) {
      alert('Por favor complete todos los datos de contacto.')
      return
    }

    const serviceName = service === 'gas' ? 'Instalación de Gas' : service === 'plomeria' ? 'Plomería en General' : 'Instalación de Calentadores'
    
    // Get sub service labels
    const selectedLabels = selectedSubServices.map(id => {
      const option = subServices[service as NonNullable<ServiceType>].find(o => o.id === id)
      return option ? `• ${option.label}` : ''
    }).filter(Boolean).join('\n')

    const message = `¡Hola Jair Cardona! He solicitado una cotización desde tu sitio web:\n\n` +
      `👤 *Cliente:* ${name}\n` +
      `📞 *Celular:* ${phone}\n` +
      `📍 *Ubicación/Barrio:* ${barrio}\n\n` +
      `🛠️ *Servicio solicitado:* ${serviceName}\n` +
      `${selectedLabels ? `\n*Detalles específicos:*\n${selectedLabels}\n` : ''}` +
      `${details ? `\n*Descripción del problema:*\n"${details}"\n` : ''}\n` +
      `¿Cuándo tendrías disponibilidad para una revisión técnica?`

    const encodedText = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/573016002318?text=${encodedText}`
    
    window.open(whatsappUrl, '_blank')
  }

  return (
    <Card className="w-full max-w-2xl mx-auto border-brand-lime/30 dark:border-brand-lime/20 shadow-xl bg-card/85 backdrop-blur-md overflow-hidden transition-all duration-300">
      {/* Step Indicator Header */}
      <div className="bg-brand-teal text-white dark:bg-brand-teal/80 px-6 py-4 flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg">Asistente de Cotización Rápida</h3>
          <p className="text-xs text-white/80">Recibe atención directa de Jair Cardona</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-brand-yellow text-brand-teal' : 'bg-white/20 text-white'}`}>1</span>
          <div className={`w-8 h-[2px] ${step >= 2 ? 'bg-brand-yellow' : 'bg-white/25'}`} />
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-brand-yellow text-brand-teal' : 'bg-white/20 text-white'}`}>2</span>
          <div className={`w-8 h-[2px] ${step >= 3 ? 'bg-brand-yellow' : 'bg-white/25'}`} />
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-brand-yellow text-brand-teal' : 'bg-white/20 text-white'}`}>3</span>
        </div>
      </div>

      <CardContent className="p-6 sm:p-8">
        {/* STEP 1: Select Service */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h4 className="text-xl font-bold tracking-tight text-foreground">¿Qué servicio necesitas hoy?</h4>
              <p className="text-sm text-muted-foreground">Selecciona la categoría principal de tu solicitud para comenzar</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Gas Button */}
              <button
                type="button"
                onClick={() => handleServiceSelect('gas')}
                className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-border hover:border-brand-blue hover:bg-brand-blue/5 dark:hover:bg-brand-blue/10 bg-card hover:shadow-md transition-all group text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 dark:bg-brand-blue/20 flex items-center justify-center text-brand-blue mb-4 group-hover:scale-110 transition-transform">
                  <Flame className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-foreground mb-1">Redes de Gas</h5>
                <p className="text-xs text-muted-foreground">Instalación, fugas, mantenimiento certificado</p>
              </button>

              {/* Plomeria Button */}
              <button
                type="button"
                onClick={() => handleServiceSelect('plomeria')}
                className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-border hover:border-brand-lime hover:bg-brand-lime/5 dark:hover:bg-brand-lime/10 bg-card hover:shadow-md transition-all group text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-lime/10 dark:bg-brand-lime/20 flex items-center justify-center text-brand-lime mb-4 group-hover:scale-110 transition-transform">
                  <Droplet className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-foreground mb-1">Plomería General</h5>
                <p className="text-xs text-muted-foreground">Cañerías, humedades, tuberías, grifos</p>
              </button>

              {/* Calentadores Button */}
              <button
                type="button"
                onClick={() => handleServiceSelect('calentadores')}
                className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-border hover:border-brand-yellow hover:bg-brand-yellow/5 dark:hover:bg-brand-yellow/10 bg-card hover:shadow-md transition-all group text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-yellow/10 dark:bg-brand-yellow/20 flex items-center justify-center text-brand-yellow mb-4 group-hover:scale-110 transition-transform">
                  <ThermometerSun className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-foreground mb-1">Calentadores</h5>
                <p className="text-xs text-muted-foreground">Montaje de paso o acumulación y reparación</p>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Sub-services and Description */}
        {step === 2 && service && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 pb-2 border-b border-border">
              <div className={`p-2 rounded-lg ${service === 'gas' ? 'bg-brand-blue/10 text-brand-blue' : service === 'plomeria' ? 'bg-brand-lime/10 text-brand-lime' : 'bg-brand-yellow/10 text-brand-yellow'}`}>
                {service === 'gas' && <Flame className="w-5 h-5" />}
                {service === 'plomeria' && <Droplet className="w-5 h-5" />}
                {service === 'calentadores' && <ThermometerSun className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="text-lg font-bold text-foreground capitalize">Servicio de {service === 'plomeria' ? 'Plomería en General' : service}</h4>
                <p className="text-xs text-muted-foreground">Selecciona uno o más trabajos específicos que requieres</p>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">Opciones sugeridas:</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {subServices[service].map((option) => (
                  <div
                    key={option.id}
                    onClick={() => toggleSubService(option.id)}
                    className={`flex items-center justify-between p-3 rounded-lg border-2 cursor-pointer transition-all ${selectedSubServices.includes(option.id) ? 'border-brand-teal bg-brand-teal/5 dark:bg-brand-teal/10 font-medium' : 'border-border hover:border-muted-foreground bg-card'}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${selectedSubServices.includes(option.id) ? 'bg-brand-teal text-white border-brand-teal' : 'border-muted-foreground bg-card'}`}>
                        {selectedSubServices.includes(option.id) && <CheckCircle2 className="w-3.5 h-3.5 fill-white text-brand-teal" />}
                      </div>
                      <span className="text-xs sm:text-sm text-foreground">{option.label}</span>
                    </div>
                    {option.estimatedCost && (
                      <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground whitespace-nowrap">
                        {option.estimatedCost}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="details" className="text-sm font-semibold text-foreground">Cuéntanos más detalles (opcional):</Label>
              <Textarea
                id="details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ej: Tengo una fuga leve cerca al regulador del patio, o requiero instalar un calentador marca Haceb de 5.5 litros..."
                className="min-h-[100px] border-border focus:border-brand-teal"
              />
            </div>

            <div className="flex justify-between items-center pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevStep}
                className="flex items-center gap-2 hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4" /> Volver
              </Button>
              <Button
                type="button"
                onClick={handleNextStep}
                className="flex items-center gap-2 bg-brand-teal text-white hover:bg-brand-teal/95"
              >
                Siguiente <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Contact details and WhatsApp Submission */}
        {step === 3 && service && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center space-y-2">
              <h4 className="text-xl font-bold tracking-tight text-foreground">¿A dónde enviaremos a Jair?</h4>
              <p className="text-sm text-muted-foreground">Tus datos están protegidos. Jair se comunicará directamente contigo para coordinar la visita</p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="client_name" className="text-sm font-medium text-foreground">Tu Nombre Completo *</Label>
                <Input
                  id="client_name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Carolina Gómez"
                  className="border-border focus:border-brand-teal"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client_phone" className="text-sm font-medium text-foreground">Número de Celular *</Label>
                  <Input
                    id="client_phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 301 600 23 18"
                    className="border-border focus:border-brand-teal"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="client_barrio" className="text-sm font-medium text-foreground">Barrio / Sector (Medellín y Valle de Aburrá) *</Label>
                  <Input
                    id="client_barrio"
                    value={barrio}
                    onChange={(e) => setBarrio(e.target.value)}
                    placeholder="Ej: Laureles, Belén, Envigado..."
                    className="border-border focus:border-brand-teal"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-brand-yellow/10 dark:bg-brand-yellow/5 border border-brand-yellow/30 text-xs sm:text-sm text-foreground/90 space-y-1">
              <p className="font-semibold text-brand-teal dark:text-brand-yellow flex items-center gap-1.5">
                💡 Información importante sobre el servicio:
              </p>
              <p>El envío de este formulario abrirá un chat directo en WhatsApp. Las tarifas finales e inspecciones presenciales se coordinan directamente con el técnico <strong>Jair Cardona</strong>, garantizando transparencia total.</p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevStep}
                className="flex items-center gap-2 hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4" /> Volver
              </Button>
              <Button
                type="button"
                onClick={sendWhatsApp}
                className="flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-lg transition-transform hover:scale-105"
              >
                <MessageSquare className="w-4 h-4 fill-white" /> Enviar por WhatsApp
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
