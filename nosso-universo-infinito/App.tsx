
import React, { useState, useEffect, useCallback } from 'react';
import StarField from './components/StarField';
import { PoemResponse, Memory } from './types';
import { 
  Heart, 
  Stars, 
  Sparkles, 
  Quote,
  ChevronDown,
  Baby,
  Infinity
} from 'lucide-react';

const memories: Memory[] = [
  {
    year: "2016",
    title: "O Início",
    description: "Aquela festinha do 6º ano... onde tudo era mais simples e o meu coração começou a bater diferente por você.",
    icon: "🎉"
  },
  {
    year: "2017",
    title: "O Pedido",
    description: "O pedido 'vergonhoso' pelo celular. Pode ter sido tímido, mas foi o passo mais importante da minha vida.",
    icon: "📱"
  },
  {
    year: "2017",
    title: "O Primeiro Beijo",
    description: "Aquele beijo que te 'traumatizou' (kkk). Um momento imperfeito que se tornou perfeitamente inesquecível.",
    icon: "💋"
  },
  {
    year: "2023",
    title: "Nossa Maior Estrela",
    description: "O ano em que o nosso universo se expandiu com a chegada da nossa pequena, iluminando tudo ao redor.",
    icon: "👶"
  }
];

const FIXED_POEM: PoemResponse = {
  title: "Constelação de Nós Dois",
  poem: "Em 2016 nossa luz começou a brilhar, um sinal sutil cruzando o vácuo do espaço. O beijo de 2017 foi a colisão perfeita de duas galáxias, criando um brilho que nunca se apaga. No ciclo sagrado de cada dia 23, nossa gravidade se renova, e em 2023, o universo nos deu sua mais bela estrela. Nosso amor é um cosmos infinito, onde o tempo não passa, apenas se transforma em eternidade."
};

const App: React.FC = () => {
  const [poem, setPoem] = useState<PoemResponse | null>(null);
  const [loadingPoem, setLoadingPoem] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleShowPoem = useCallback(() => {
    setLoadingPoem(true);
    // Simula um pequeno delay para efeito visual de "revelação"
    setTimeout(() => {
      setPoem(FIXED_POEM);
      setLoadingPoem(false);
    }, 800);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-pink-500 selection:text-white">
      <StarField />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 z-10">
        <div className={`transition-all duration-1000 transform ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <Heart className="w-16 h-16 text-pink-500 animate-pulse mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-celestial font-bold mb-4 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300">
            NOSSO UNIVERSO
          </h1>
          <p className="text-xl md:text-2xl font-romantic text-indigo-100 max-w-2xl mx-auto opacity-80">
            "Sabe por que eu te amo infinito? Porque infinito é como o universo."
          </p>
        </div>
        
        <div className="absolute bottom-10 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white opacity-50" />
        </div>
      </section>

      {/* Message Section */}
      <section className="relative py-20 px-6 md:px-20 z-10">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-16 border border-white/10 shadow-2xl">
          <Quote className="w-12 h-12 text-pink-400 mb-6 opacity-50" />
          <div className="space-y-6 text-lg md:text-xl leading-relaxed font-light text-slate-200">
            <p>
              Aiii… já faz tanto tempo que às vezes parece até que eu nem lembro, né? Mas quero que você saiba que cada momento ainda está guardado na minha mente.
            </p>
            <p>
              Desde aquela festinha do 6º ano, lá em 2016, até o pedido vergonhoso pelo celular… e o primeiro beijo que te traumatizou (kkk), lá em 2017.
            </p>
            <p>
              Eu sei que faz muito tempo, mas quando te olho, ainda vejo aquela mesma menina por quem me apaixonei. E acho que, mesmo depois de tanto tempo, de tantas coisas, mesmo a gente brigando às vezes, eu sei: <span className="text-pink-400 font-semibold">é você que eu amo.</span>
            </p>
            <p className="italic">
              Sabe por que eu te amo infinito? Porque infinito é como o universo. Começou como uma explosão e continua crescendo sem parar, mesmo com alguns buracos pelo caminho. Mas o número de estrelas sempre prevalece.
            </p>
            <p className="font-celestial text-xl pt-4 text-center text-pink-300">
              E no centro desse universo está você, minha estrela. Obrigado por clarear minha mente sempre que eu me perco.
            </p>
          </div>
        </div>
      </section>

      {/* Celestial Alignment Section */}
      <section className="relative py-16 px-6 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-8 font-celestial tracking-widest uppercase">
            <Sparkles className="w-4 h-4" /> Alinhamento dos Astros
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-pink-500/10 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-1000"></div>
            <div className="relative space-y-8">
              <div className="flex justify-center items-center gap-8 md:gap-16">
                <div className="text-center">
                  <span className="block text-6xl md:text-8xl font-celestial font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">23</span>
                  <span className="text-pink-400 text-xs uppercase tracking-[0.3em]">O Dia</span>
                </div>
                <Infinity className="w-12 h-12 text-white/20" />
                <div className="text-center">
                  <span className="block text-6xl md:text-8xl font-celestial font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">2023</span>
                  <span className="text-pink-400 text-xs uppercase tracking-[0.3em]">O Ano</span>
                </div>
              </div>
              <p className="text-xl md:text-2xl font-romantic text-indigo-100 max-w-xl mx-auto leading-relaxed">
                E o destino é engraçado, né? Nosso amor se selou no dia 23, e quis o universo que em 2023 a nossa pequena nascesse para provar que nada é coincidência.
              </p>
              <div className="flex justify-center">
                <Baby className="w-8 h-8 text-pink-300 opacity-60 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-20 z-10">
        <h2 className="text-4xl font-celestial text-center mb-16 tracking-widest text-white">Nossas Constelações</h2>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {memories.map((memory, index) => (
            <div 
              key={index}
              className="group relative bg-indigo-900/20 backdrop-blur-sm p-8 rounded-2xl border border-indigo-500/30 hover:border-pink-500/50 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:scale-125 transition-transform">
                {memory.icon}
              </div>
              <div className="text-pink-400 font-bold mb-2 font-celestial">{memory.year}</div>
              <h3 className="text-xl font-semibold mb-4 text-white">{memory.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{memory.description}</p>
              <div className="mt-6 h-1 w-12 bg-pink-500/30 group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* Fixed Poem Section */}
      <section className="relative py-20 px-6 z-10 flex flex-col items-center">
        <div className="max-w-2xl w-full text-center">
          <h2 className="text-3xl font-celestial mb-8 text-white">Uma Mensagem das Estrelas</h2>
          {!poem ? (
            <button 
              onClick={handleShowPoem}
              disabled={loadingPoem}
              className="group relative px-8 py-4 bg-transparent border border-pink-500 text-pink-500 rounded-full font-semibold overflow-hidden hover:text-white transition-colors duration-300 disabled:opacity-50"
            >
              <div className="absolute inset-0 w-0 bg-pink-500 transition-all duration-300 group-hover:w-full -z-10" />
              {loadingPoem ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="animate-spin w-5 h-5" /> Consultando os astros...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Stars className="w-5 h-5" /> Ler Poema Cósmico
                </span>
              )}
            </button>
          ) : (
            <div className="mt-4 p-8 bg-indigo-950/40 rounded-3xl border border-pink-500/20 animate-[fade-in_1s_ease-out]">
              <h3 className="text-2xl font-romantic text-pink-300 mb-6">{poem.title}</h3>
              <div className="whitespace-pre-line text-slate-300 italic text-lg leading-relaxed font-light">
                {poem.poem}
              </div>
              <button 
                onClick={() => setPoem(null)}
                className="mt-8 text-xs text-slate-500 hover:text-pink-400 transition-colors uppercase tracking-widest"
              >
                Fechar Mensagem
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 text-center z-10 border-t border-white/5">
        <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
          Feito com <Heart className="w-4 h-4 text-pink-500" /> por quem nunca vai deixar de te olhar.
        </p>
        <p className="text-slate-600 text-xs mt-2 font-celestial tracking-widest uppercase">
          Desde 2016 &bull; Para Todo o Sempre
        </p>
      </footer>
    </div>
  );
};

export default App;
