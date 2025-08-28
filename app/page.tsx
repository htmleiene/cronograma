"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useForm } from "react-hook-form"
import {
  BookOpen,
  Brain,
  CalendarIcon,
  Clock,
  GraduationCap,
  Target,
  TrendingUp,
  Sparkles,
  Users,
  Award,
  Zap,
  Star,
  MapPin,
} from "lucide-react"

interface StudyPreferences {
  university: string
  course: string
  weeklyHours: number
  pace: "accelerated" | "normal" | "relaxed"
  style: "theoretical" | "practical" | "mixed"
}

interface Subject {
  id: string
  name: string
  credits: number
  semester: number
  prerequisites: string[]
  category: "foundation" | "specialization"
  estimatedHours: number
}

const mockSubjects: Subject[] = [
  {
    id: "1",
    name: "Introdução à Administração",
    credits: 4,
    semester: 1,
    prerequisites: [],
    category: "foundation",
    estimatedHours: 60,
  },
  {
    id: "2",
    name: "Matemática Básica",
    credits: 4,
    semester: 1,
    prerequisites: [],
    category: "foundation",
    estimatedHours: 80,
  },
  {
    id: "3",
    name: "Contabilidade Geral",
    credits: 6,
    semester: 2,
    prerequisites: ["1"],
    category: "foundation",
    estimatedHours: 90,
  },
  {
    id: "4",
    name: "Teoria das Organizações",
    credits: 4,
    semester: 2,
    prerequisites: ["1"],
    category: "specialization",
    estimatedHours: 60,
  },
  {
    id: "5",
    name: "Marketing Estratégico",
    credits: 6,
    semester: 3,
    prerequisites: ["1", "4"],
    category: "specialization",
    estimatedHours: 90,
  },
]

const animaUniversities = [
  { value: "una", label: "UNA - Centro Universitário UNA", group: "Ânima" },
  { value: "unisul", label: "UNISUL - Universidade do Sul de Santa Catarina", group: "Ânima" },
  { value: "unifacs", label: "UNIFACS - Universidade Salvador", group: "Ânima" },
  { value: "uniritter", label: "UniRitter - Centro Universitário Ritter dos Reis", group: "Ânima" },
  { value: "unisociesc", label: "UNISOCIESC - Centro Universitário Sociesc", group: "Ânima" },
  { value: "uniassselvi", label: "UNIASSELVI - Centro Universitário Leonardo da Vinci", group: "Ânima" },
  { value: "unifg", label: "UniFG - Centro Universitário Faculdade Guanambi", group: "Ânima" },
  { value: "unibh", label: "UniBH - Centro Universitário de Belo Horizonte", group: "Ânima" },
  { value: "unifacisa", label: "UNIFACISA - Centro Universitário FACISA", group: "Ânima" },
  { value: "unisantacruz", label: "UNISANTA - Universidade Santa Cecília", group: "Ânima" },
  { value: "usp", label: "Universidade de São Paulo (USP)", group: "Públicas" },
  { value: "unicamp", label: "Universidade Estadual de Campinas (UNICAMP)", group: "Públicas" },
  { value: "ufrj", label: "Universidade Federal do Rio de Janeiro (UFRJ)", group: "Públicas" },
  { value: "ufmg", label: "Universidade Federal de Minas Gerais (UFMG)", group: "Públicas" },
  { value: "puc", label: "Pontifícia Universidade Católica (PUC)", group: "Privadas" },
  { value: "mackenzie", label: "Universidade Presbiteriana Mackenzie", group: "Privadas" },
  { value: "fgv", label: "Fundação Getúlio Vargas (FGV)", group: "Privadas" },
]

export default function AdaptiveStudyScheduler() {
  const [currentStep, setCurrentStep] = useState<"setup" | "schedule" | "timeline">("setup")
  const [preferences, setPreferences] = useState<StudyPreferences | null>(null)
  const [schedule, setSchedule] = useState<any[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  const form = useForm<StudyPreferences>({
    defaultValues: {
      university: "",
      course: "",
      weeklyHours: 15,
      pace: "normal",
      style: "mixed",
    },
  })

  useEffect(() => {
    const handleResizeObserverError = (e: ErrorEvent) => {
      if (e.message === "ResizeObserver loop completed with undelivered notifications.") {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
    }

    window.addEventListener("error", handleResizeObserverError)
    return () => window.removeEventListener("error", handleResizeObserverError)
  }, [])

  const generateSchedule = (prefs: StudyPreferences) => {
    // Simulated AI schedule generation
    const baseSchedule = mockSubjects.map((subject, index) => ({
      ...subject,
      startWeek: index * 4 + 1,
      duration: Math.ceil(subject.estimatedHours / prefs.weeklyHours),
      weeklyHours: Math.min(subject.estimatedHours / 4, prefs.weeklyHours * 0.4),
      progress: Math.random() * 30, // Simulated progress
    }))

    setSchedule(baseSchedule)
    setCurrentStep("schedule")
  }

  const onSubmit = (data: StudyPreferences) => {
    setPreferences(data)
    generateSchedule(data)
  }

  if (currentStep === "setup") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative">
                <div className="p-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl">
                  <Brain className="h-10 w-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-5xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  IA Grade
                </h1>
                <div className="flex items-center gap-2 justify-center mt-2">
                  <Sparkles className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-semibold text-emerald-600">Powered by AI</span>
                </div>
              </div>
            </div>
            <p className="text-xl text-gray-600 text-balance max-w-3xl mx-auto leading-relaxed">
              Transforme sua grade curricular em um cronograma de estudos personalizado com inteligência artificial.
              <span className="text-emerald-600 font-semibold"> Mais de 50.000 estudantes já confiam em nós!</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-12">
              <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white transition-transform hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 bg-emerald-100 rounded-full">
                      <Users className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-emerald-600">50K+</div>
                  <div className="text-sm text-gray-600">Estudantes Ativos</div>
                </CardContent>
              </Card>

              <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-white transition-transform hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 bg-teal-100 rounded-full">
                      <Award className="h-6 w-6 text-teal-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-teal-600">95%</div>
                  <div className="text-sm text-gray-600">Taxa de Sucesso</div>
                </CardContent>
              </Card>

              <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white transition-transform hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-3 bg-emerald-100 rounded-full">
                      <Zap className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-emerald-600">2.5x</div>
                  <div className="text-sm text-gray-600">Mais Eficiente</div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-emerald-200 shadow-xl bg-white">
              <CardHeader className="text-center pb-8">
                <CardTitle className="flex items-center justify-center gap-3 text-2xl">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  Configure seu Perfil Acadêmico
                </CardTitle>
                <CardDescription className="text-lg">
                  Conte-nos sobre seu curso e preferências de estudo para criarmos o cronograma perfeito
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="university"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-emerald-600" />
                              Universidade
                            </FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className="h-12 border-emerald-200 focus:border-emerald-400">
                                  <SelectValue placeholder="Selecione sua universidade" />
                                </SelectTrigger>
                                <SelectContent>
                                  {Object.entries(
                                    animaUniversities.reduce(
                                      (acc, uni) => {
                                        if (!acc[uni.group]) acc[uni.group] = []
                                        acc[uni.group].push(uni)
                                        return acc
                                      },
                                      {} as Record<string, typeof animaUniversities>,
                                    ),
                                  ).map(([group, universities]) => (
                                    <div key={group}>
                                      <div className="px-2 py-1.5 text-sm font-semibold text-emerald-600 bg-emerald-50">
                                        {group}
                                      </div>
                                      {universities.map((uni) => (
                                        <SelectItem key={uni.value} value={uni.value} className="pl-4">
                                          {uni.label}
                                        </SelectItem>
                                      ))}
                                    </div>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="course"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-emerald-600" />
                              Curso
                            </FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className="h-12 border-emerald-200 focus:border-emerald-400">
                                  <SelectValue placeholder="Selecione seu curso" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="administracao">Administração</SelectItem>
                                  <SelectItem value="engenharia">Engenharia</SelectItem>
                                  <SelectItem value="direito">Direito</SelectItem>
                                  <SelectItem value="medicina">Medicina</SelectItem>
                                  <SelectItem value="psicologia">Psicologia</SelectItem>
                                  <SelectItem value="ciencia-computacao">Ciência da Computação</SelectItem>
                                  <SelectItem value="marketing">Marketing</SelectItem>
                                  <SelectItem value="arquitetura">Arquitetura e Urbanismo</SelectItem>
                                  <SelectItem value="enfermagem">Enfermagem</SelectItem>
                                  <SelectItem value="pedagogia">Pedagogia</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="weeklyHours"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold flex items-center gap-2">
                            <Clock className="h-4 w-4 text-emerald-600" />
                            Horas de estudo por semana
                          </FormLabel>
                          <FormControl>
                            <div className="space-y-4">
                              <Input
                                type="number"
                                min="5"
                                max="40"
                                className="h-12 border-emerald-200 focus:border-emerald-400 text-lg"
                                {...field}
                                onChange={(e) => field.onChange(Number.parseInt(e.target.value))}
                              />
                              <div className="flex justify-between text-sm text-gray-500">
                                <span>5h (mínimo)</span>
                                <span className="font-semibold text-emerald-600">{field.value}h selecionadas</span>
                                <span>40h (máximo)</span>
                              </div>
                              <div className="h-2 bg-emerald-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500"
                                  style={{ width: `${((field.value - 5) / 35) * 100}%` }}
                                />
                              </div>
                            </div>
                          </FormControl>
                          <FormDescription className="text-base">
                            Quantas horas você pode dedicar aos estudos semanalmente?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="pace"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-emerald-600" />
                              Ritmo de aprendizado
                            </FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className="h-12 border-emerald-200 focus:border-emerald-400">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="accelerated">🚀 Acelerado - Máxima velocidade</SelectItem>
                                  <SelectItem value="normal">⚡ Normal - Ritmo equilibrado</SelectItem>
                                  <SelectItem value="relaxed">🌱 Tranquilo - Sem pressa</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="style"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold flex items-center gap-2">
                              <Target className="h-4 w-4 text-emerald-600" />
                              Estilo de aprendizado
                            </FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger className="h-12 border-emerald-200 focus:border-emerald-400">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="theoretical">📚 Teórico - Foco na teoria</SelectItem>
                                  <SelectItem value="practical">🛠️ Prático - Mão na massa</SelectItem>
                                  <SelectItem value="mixed">🎯 Misto - Teoria + Prática</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="pt-4">
                      <Button
                        type="submit"
                        className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all duration-300"
                        size="lg"
                      >
                        <Brain className="mr-3 h-5 w-5" />
                        Gerar Cronograma com IA
                        <Sparkles className="ml-3 h-5 w-5" />
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8 p-6 bg-white rounded-2xl border border-emerald-200 shadow-lg">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Seu Cronograma Personalizado
              </span>
            </h1>
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {preferences?.course}
              </Badge>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {preferences?.weeklyHours}h semanais
              </span>
              <span className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                Ritmo {preferences?.pace}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setCurrentStep("setup")}
            className="border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300"
          >
            Ajustar Configurações
          </Button>
        </div>

        <Tabs defaultValue="timeline" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white border border-emerald-200">
            <TabsTrigger
              value="timeline"
              className="flex items-center gap-2 data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700"
            >
              <CalendarIcon className="h-4 w-4" />
              Timeline
            </TabsTrigger>
            <TabsTrigger
              value="subjects"
              className="flex items-center gap-2 data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700"
            >
              <BookOpen className="h-4 w-4" />
              Disciplinas
            </TabsTrigger>
            <TabsTrigger
              value="calendar"
              className="flex items-center gap-2 data-[state=active]:bg-emerald-100 data-[state=active]:text-emerald-700"
            >
              <Target className="h-4 w-4" />
              Calendário
            </TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                <Card className="border-emerald-200 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-emerald-600" />
                      Cronograma de Estudos
                    </CardTitle>
                    <CardDescription>Sua jornada acadêmica organizada semana a semana</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {schedule.map((item, index) => (
                        <div key={item.id} className="relative group">
                          {index !== schedule.length - 1 && (
                            <div className="absolute left-6 top-16 w-0.5 h-20 bg-gradient-to-b from-emerald-300 to-teal-300" />
                          )}
                          <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-emerald-50 transition-colors">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                              <span className="text-sm font-bold text-white">S{item.semester}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-3">
                                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                                <Badge
                                  variant={item.category === "foundation" ? "default" : "secondary"}
                                  className={
                                    item.category === "foundation"
                                      ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                                      : "bg-teal-100 text-teal-700 border-teal-200"
                                  }
                                >
                                  {item.category === "foundation" ? "Fundamento" : "Especialização"}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-emerald-600" />
                                  <span className="font-medium">{item.weeklyHours}h/semana</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <CalendarIcon className="h-4 w-4 text-emerald-600" />
                                  <span className="font-medium">{item.duration} semanas</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <BookOpen className="h-4 w-4 text-emerald-600" />
                                  <span className="font-medium">{item.credits} créditos</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                                  <span className="font-medium">{Math.round(item.progress)}% concluído</span>
                                </div>
                              </div>
                              <Progress value={item.progress} className="h-3" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Award className="h-5 w-5 text-emerald-600" />
                      Estatísticas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-emerald-100">
                      <span className="text-sm text-gray-600">Total de disciplinas</span>
                      <span className="font-bold text-emerald-600">{schedule.length}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-emerald-100">
                      <span className="text-sm text-gray-600">Horas totais</span>
                      <span className="font-bold text-emerald-600">
                        {schedule.reduce((acc, item) => acc + item.estimatedHours, 0)}h
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-emerald-100">
                      <span className="text-sm text-gray-600">Progresso geral</span>
                      <span className="font-bold text-emerald-600">
                        {Math.round(schedule.reduce((acc, item) => acc + item.progress, 0) / schedule.length)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-white">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-5 w-5 text-teal-600" />
                      Próximas Atividades
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-4 bg-gradient-to-r from-emerald-100 to-emerald-50 rounded-lg border border-emerald-200">
                      <p className="font-semibold text-sm text-emerald-800">Revisão: Matemática Básica</p>
                      <p className="text-xs text-emerald-600 mt-1">Amanhã, 14:00</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-teal-100 to-teal-50 rounded-lg border border-teal-200">
                      <p className="font-semibold text-sm text-teal-800">Exercícios: Contabilidade</p>
                      <p className="text-xs text-teal-600 mt-1">Sábado, 09:00</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="subjects">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schedule.map((subject) => (
                <Card key={subject.id} className="border-emerald-200 bg-white">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{subject.name}</CardTitle>
                      <Badge
                        variant={subject.category === "foundation" ? "default" : "secondary"}
                        className={
                          subject.category === "foundation"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                            : "bg-teal-100 text-teal-700 border-teal-200"
                        }
                      >
                        {subject.category === "foundation" ? "Base" : "Especialização"}
                      </Badge>
                    </div>
                    <CardDescription>
                      Semestre {subject.semester} • {subject.credits} créditos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Progress value={subject.progress} className="h-3" />
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-600 font-semibold">
                          {Math.round(subject.progress)}% concluído
                        </span>
                        <span className="text-gray-600">{subject.estimatedHours}h totais</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="calendar">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="border-emerald-200 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5 text-emerald-600" />
                      Calendário de Estudos
                    </CardTitle>
                    <CardDescription>Visualize suas sessões de estudo programadas</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border border-emerald-200"
                    />
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="border-emerald-200 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-emerald-600" />
                      Agenda do Dia
                    </CardTitle>
                    <CardDescription>
                      {selectedDate?.toLocaleDateString("pt-BR", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border border-emerald-200 rounded-lg bg-gradient-to-r from-emerald-50 to-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                        <span className="font-semibold text-sm">09:00 - 11:00</span>
                      </div>
                      <p className="text-sm text-gray-700">Matemática Básica - Teoria</p>
                    </div>
                    <div className="p-4 border border-teal-200 rounded-lg bg-gradient-to-r from-teal-50 to-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-teal-500 rounded-full" />
                        <span className="font-semibold text-sm">14:00 - 16:00</span>
                      </div>
                      <p className="text-sm text-gray-700">Contabilidade - Exercícios</p>
                    </div>
                    <div className="p-4 border border-emerald-200 rounded-lg bg-gradient-to-r from-emerald-50 to-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full" />
                        <span className="font-semibold text-sm">19:00 - 20:00</span>
                      </div>
                      <p className="text-sm text-gray-700">Revisão Geral</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
