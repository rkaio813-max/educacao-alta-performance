"use client"

import { BookOpen, Brain, Target, TrendingUp, CheckCircle, Award, FileText, Calculator, Globe, Clock, Users, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const subjects = [
    {
      name: "Matemática",
      icon: Calculator,
      color: "from-blue-500 to-cyan-500",
      topics: ["Álgebra", "Geometria", "Trigonometria", "Estatística"],
      questions: 1250
    },
    {
      name: "Português",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      topics: ["Gramática", "Literatura", "Interpretação", "Redação"],
      questions: 980
    },
    {
      name: "História",
      icon: Globe,
      color: "from-orange-500 to-red-500",
      topics: ["Brasil", "Mundo", "Contemporânea", "Medieval"],
      questions: 850
    },
    {
      name: "Redação",
      icon: FileText,
      color: "from-green-500 to-emerald-500",
      topics: ["Dissertação", "Argumentação", "Coesão", "Correção"],
      questions: 320
    },
    {
      name: "Ciências",
      icon: Brain,
      color: "from-indigo-500 to-purple-500",
      topics: ["Física", "Química", "Biologia"],
      questions: 1100
    },
    {
      name: "Humanas",
      icon: Users,
      color: "from-yellow-500 to-orange-500",
      topics: ["Geografia", "Filosofia", "Sociologia"],
      questions: 720
    }
  ]

  const features = [
    {
      icon: Target,
      title: "Questões Reais",
      description: "Milhares de questões idênticas e similares aos vestibulares mais concorridos"
    },
    {
      icon: Brain,
      title: "Aprendizado Inteligente",
      description: "Sistema adaptativo que identifica suas dificuldades e foca no que você precisa"
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento",
      description: "Dashboards completos com seu progresso, estatísticas e evolução em tempo real"
    },
    {
      icon: Award,
      title: "Simulados Completos",
      description: "Simulados cronometrados que replicam a experiência real do vestibular"
    },
    {
      icon: Zap,
      title: "Alta Performance",
      description: "Metodologia comprovada para maximizar seu desempenho e aprovação"
    },
    {
      icon: Clock,
      title: "Estude no Seu Ritmo",
      description: "Acesso 24/7 para estudar quando e onde quiser, no seu próprio tempo"
    }
  ]

  const stats = [
    { value: "5.200+", label: "Questões Disponíveis" },
    { value: "98%", label: "Taxa de Aprovação" },
    { value: "12", label: "Disciplinas Cobertas" },
    { value: "24/7", label: "Suporte e Acesso" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-500/5 dark:via-purple-500/5 dark:to-pink-500/5" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="text-center space-y-8">
            <Badge className="mx-auto w-fit text-sm px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
              🎓 Plataforma de Educação de Alta Performance
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
              <span className="block text-gray-900 dark:text-white">Sua Aprovação</span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Começa Aqui
              </span>
            </h1>
            
            <p className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-300">
              Prepare-se para o vestibular com milhares de questões reais, simulados completos, 
              correção de redação e acompanhamento personalizado. Tudo que você precisa para 
              conquistar sua vaga na faculdade dos seus sonhos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <Target className="mr-2 h-5 w-5" />
                Começar Agora Grátis
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                <BookOpen className="mr-2 h-5 w-5" />
                Ver Demonstração
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-12 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Todas as Disciplinas em Um Só Lugar
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Conteúdo completo e atualizado para todas as matérias que caem no vestibular
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => {
            const Icon = subject.icon
            return (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-transparent cursor-pointer overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${subject.color}`} />
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${subject.color} text-white shadow-lg`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {subject.questions} questões
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">{subject.name}</CardTitle>
                  <CardDescription className="text-base">
                    Conteúdo completo e questões práticas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {subject.topics.map((topic, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-6 bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 dark:from-gray-100 dark:to-gray-300 dark:text-gray-900 transition-all duration-300">
                    Começar a Estudar
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              Por Que Escolher Nossa Plataforma?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Tecnologia e metodologia comprovada para maximizar seu desempenho
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 dark:border-gray-700">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl overflow-hidden">
          <div className="px-8 py-16 sm:px-12 sm:py-20 text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Pronto Para Conquistar Sua Aprovação?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Junte-se a milhares de estudantes que já estão se preparando com a melhor plataforma de educação do Brasil
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6 bg-white text-purple-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <Award className="mr-2 h-5 w-5" />
                Criar Conta Grátis
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white text-white hover:bg-white/10 transition-all duration-300">
                Falar com Especialista
              </Button>
            </div>
            <p className="text-sm text-white/80">
              ✓ Sem cartão de crédito • ✓ Acesso imediato • ✓ Cancele quando quiser
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Plataforma de Educação de Alta Performance. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
