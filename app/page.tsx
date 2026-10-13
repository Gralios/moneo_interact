"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

// Posições e tempos das partículas flutuantes (em laranja, branco e cinza)
const PARTICLES = [
  { id: 1, top: "15%", left: "45%", size: 4, duration: "7s", delay: "0s", color: "bg-orange-400" },
  { id: 2, top: "35%", left: "65%", size: 3, duration: "9s", delay: "1.5s", color: "bg-white" },
  { id: 3, top: "70%", left: "55%", size: 5, duration: "11s", delay: "0.5s", color: "bg-orange-500" },
  { id: 4, top: "25%", left: "82%", size: 3, duration: "8s", delay: "2s", color: "bg-slate-300" },
  { id: 5, top: "60%", left: "78%", size: 6, duration: "12s", delay: "3s", color: "bg-orange-300" },
  { id: 6, top: "82%", left: "40%", size: 3, duration: "9s", delay: "1s", color: "bg-white" },
  { id: 7, top: "48%", left: "52%", size: 4, duration: "10s", delay: "2.5s", color: "bg-slate-400" },
  { id: 8, top: "18%", left: "60%", size: 5, duration: "8.5s", delay: "0.8s", color: "bg-orange-400" },
  { id: 9, top: "75%", left: "88%", size: 4, duration: "10.5s", delay: "1.8s", color: "bg-white" },
  { id: 10, top: "40%", left: "90%", size: 3, duration: "7.5s", delay: "3.2s", color: "bg-orange-400" },
  { id: 11, top: "88%", left: "68%", size: 4, duration: "9.5s", delay: "0.3s", color: "bg-slate-300" },
  { id: 12, top: "12%", left: "30%", size: 3, duration: "11s", delay: "2.2s", color: "bg-orange-300" },
];

export default function LoginPage() {
  const router = useRouter(); // Roteador do Next.js para mudar de página
  
  // Estados dos campos do formulário
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  
  // Estados para controlar o botão e os erros
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Função que roda quando clicamos em "Entrar no Sistema"
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // Muda o texto do botão
    setErrorMsg("");  // Limpa mensagens de erro anteriores

    try {
      // Envia os dados para a nossa própria API (route.ts)
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Se a API validou no moneo com sucesso, redireciona para o Dashboard
        router.push(data.redirect);
      } else {
        // Se a API retornou erro (ex: senha errada), mostra na tela
        setErrorMsg(data.error || "E-mail ou senha incorretos.");
        setLoading(false); // Volta o botão ao normal
      }
    } catch (err) {
      // Se houver erro de rede (servidor offline)
      setErrorMsg("Falha na comunicação com o servidor interno.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen w-full bg-[#060B16] text-white flex flex-col lg:flex-row relative overflow-x-hidden lg:overflow-hidden font-sans select-none">
      {/* Animações CSS da Fumaça/Névoa e das Partículas */}
      <style>{`
        @keyframes smokeDrift1 {
          0% { transform: translate(0px, 0px) scale(1); opacity: 0.35; }
          50% { transform: translate(60px, -30px) scale(1.15); opacity: 0.55; }
          100% { transform: translate(-20px, 20px) scale(0.95); opacity: 0.35; }
        }
        @keyframes smokeDrift2 {
          0% { transform: translate(0px, 0px) scale(1.05); opacity: 0.25; }
          50% { transform: translate(-70px, 40px) scale(1.2); opacity: 0.45; }
          100% { transform: translate(30px, -25px) scale(0.95); opacity: 0.25; }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.2; }
          50% { transform: translateY(-35px) translateX(15px); opacity: 0.85; }
        }
        .smoke-layer-1 {
          animation: smokeDrift1 16s ease-in-out infinite alternate;
        }
        .smoke-layer-2 {
          animation: smokeDrift2 22s ease-in-out infinite alternate;
        }
        .particle-float {
          animation: floatParticle var(--duration) ease-in-out infinite;
          animation-delay: var(--delay);
        }
      `}</style>

      {/* =========================================================
1. CAMADA DE FUNDO: FUMAÇA + PARTÍCULAS
      ========================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_#132347_0%,_#091224_55%,_#050914_100%)] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060B16] via-[#060B16]/85 to-transparent lg:w-8/12" />

        <div className="smoke-layer-1 absolute top-[10%] right-[5%] w-[600px] h-[450px] rounded-full bg-gradient-to-tr from-[#1E3A8A]/35 via-slate-500/15 to-transparent blur-[110px]" />
        <div className="smoke-layer-2 absolute bottom-[5%] right-[15%] w-[550px] h-[400px] rounded-full bg-gradient-to-tl from-orange-500/20 via-amber-500/10 to-transparent blur-[120px]" />
        <div className="smoke-layer-1 absolute top-[40%] left-[35%] w-[500px] h-[300px] rounded-full bg-slate-400/10 blur-[130px]" />

        {PARTICLES.map((p) => (
          <span
            key={p.id}
            style={{ top: p.top, left: p.left, width: `${p.size}px`, height: `${p.size}px`, "--duration": p.duration, "--delay": p.delay } as React.CSSProperties}
            className={`particle-float absolute rounded-full ${p.color} shadow-[0_0_12px_rgba(249,115,22,0.8)]`}
          />
        ))}
      </div>

      {/* =========================================================
          2. COLUNA ESQUERDA: CARD DE LOGIN 
      ========================================================= */}
      <div className="relative z-10 w-full lg:w-5/12 flex flex-col justify-between gap-4 p-5 sm:p-8 lg:py-6 lg:px-12 min-h-screen lg:h-full">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/25 border border-orange-400/30">
            <span className="font-black text-lg sm:text-xl text-white tracking-tighter">I</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-wider text-base sm:text-lg text-white leading-none">INTERACT</span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-slate-400 uppercase mt-0.5">Plataforma</span>
          </div>
        </div>

        <div className="w-full max-w-[425px] my-auto mx-auto lg:mx-0 space-y-5 bg-[#0B1325]/75 backdrop-blur-xl p-6 sm:p-7 rounded-3xl border border-slate-800/90 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-400 mb-1.5">Bem-vindo de volta</span>
            <h1 className="text-2xl sm:text-[30px] font-extrabold tracking-tight text-white leading-tight">Acesse sua conta</h1>
            <p className="text-xs sm:text-[13px] text-slate-400 mt-1.5">Insira suas credenciais abaixo para continuar no sistema.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Aviso de Erro (Aparece se der problema no login) */}
            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[13px] flex items-center gap-2.5 animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errorMsg}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 tracking-wide">E-mail</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-[18px] sm:w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@grendene.com.br"
                  className="w-full pl-11 pr-4 py-3 bg-[#121D35]/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 tracking-wide">Senha</label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-[18px] sm:w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full pl-11 pr-4 py-3 bg-[#121D35]/90 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="pt-0.5">
                <a href="#" className="text-xs text-orange-400 hover:text-orange-300 font-medium transition-colors">Esqueceu a senha?</a>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-600 bg-[#121D35] text-orange-500 focus:ring-orange-500 accent-orange-500 cursor-pointer"
                />
                Manter conectado neste computador
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait"
            >
              {loading ? "Acessando o moneo..." : "Entrar no Sistema"}
            </button>
          </form>

          <div className="pt-3.5 border-t border-slate-800/80 text-center">
            <p className="text-xs text-slate-400">
              Ao acessar, você concorda com nossos{" "}
              <a href="#" className="text-orange-400 hover:text-orange-300 font-medium underline underline-offset-4">
                Termos e Condições
              </a>
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 hidden lg:block shrink-0">
          2026 Interact_1.0 - Gestão da Inovação. Todos os direitos reservados.
        </p>
      </div>

      {/* =========================================================
          3. COLUNA DIREITA: DESTAQUE SOBRE A IMAGEM / PARTÍCULAS
      ========================================================= */}
      <div className="hidden lg:flex relative z-10 flex-1 flex-col justify-end lg:py-8 lg:px-14 pointer-events-none">
        <div className="w-full max-w-[410px] ml-auto text-right">
          <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/70 backdrop-blur-md mb-3">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-medium text-slate-300 leading-none">Ambiente Sincronizado</span>
          </div>

          <h2 className="text-3xl xl:text-[38px] font-extrabold tracking-tight leading-tight uppercase text-white drop-shadow-lg">
            CONECTE-SE À <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300">
              SUA APLICAÇÃO
            </span>
          </h2>

          <p className="text-slate-300/90 mt-2.5 text-sm leading-relaxed text-balance">
            Monitore sensores, atuadores e processos de forma visual, segura e unificada com a nova plataforma Interact 1.0.
          </p>
        </div>
      </div>
    </div>
  );
}