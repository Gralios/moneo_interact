"use client";

import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Tentando login no Interact com: ${email}`);
  };

  return (
    <div className="min-h-screen w-full bg-[#060B16] text-white flex flex-col lg:flex-row relative overflow-hidden font-sans select-none">
      {/* =========================================================
          FUNDO ESPACIAL GLOBAL (Visível no Mobile e Desktop)
      ========================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Brilho Azul-Marinho no topo esquerdo */}
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-[#1E3A8A]/40 via-[#0F172A]/20 to-transparent blur-3xl" />

        {/* Brilho Laranja suave no ambiente */}
        <div className="absolute top-[25%] left-[25%] w-[350px] h-[350px] rounded-full bg-orange-500/10 blur-[130px]" />

        {/* Planeta Principal no Canto Superior (Azul-Marinho + Luz Laranja) */}
        <div className="absolute -top-16 -left-16 lg:top-8 lg:left-8 w-64 h-64 lg:w-88 lg:h-88 rounded-full bg-gradient-to-tr from-[#091326] via-[#1E3A8A] to-[#FB923C] shadow-[0_0_90px_rgba(249,115,22,0.25)] opacity-90">
          {/* Textura interna do planeta */}
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.22),transparent_55%)]" />
        </div>

        {/* Anel Orbital em volta do Planeta */}
        <div className="absolute top-12 -left-24 lg:top-36 lg:-left-10 w-[380px] lg:w-[540px] h-[90px] lg:h-[120px] border border-slate-400/20 rounded-[100%] -rotate-12" />

        {/* Planeta Secundário (Tons de Cinza/Ardósia e Laranja) */}
        <div className="hidden sm:block absolute top-[45%] left-[38%] w-24 h-24 rounded-full bg-gradient-to-b from-slate-300 via-slate-700 to-[#060B16] shadow-[0_0_40px_rgba(255,255,255,0.08)]">
          <div className="absolute top-1/2 -left-5 w-36 h-7 border border-orange-400/30 rounded-[100%] rotate-12" />
        </div>

        {/* Planeta Menor Inferior */}
        <div className="hidden lg:block absolute bottom-[22%] left-[12%] w-14 h-14 rounded-full bg-gradient-to-tr from-[#060B16] via-[#1E293B] to-orange-400/70 opacity-80" />

        {/* Estrelas Cadentes (Meteoritos) */}
        <div className="absolute top-[18%] left-[30%] w-28 h-[2px] bg-gradient-to-r from-transparent via-orange-300 to-white rotate-[35deg] opacity-70" />
        <div className="hidden lg:block absolute bottom-[30%] left-[28%] w-36 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300 to-white rotate-[35deg] opacity-50" />

        {/* Pontos de Estrelas */}
        <div className="absolute top-[14%] left-[48%] w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
        <div className="absolute top-[65%] left-[18%] w-1 h-1 bg-orange-400 rounded-full" />
        <div className="absolute top-[36%] left-[12%] w-1.5 h-1.5 bg-slate-300 rounded-full opacity-75" />
        <div className="absolute bottom-[18%] left-[42%] w-2 h-2 bg-orange-300 rounded-full blur-[1px]" />
      </div>

      {/* =========================================================
          COLUNA ESQUERDA: Ilustração + Logo + Frase (Desktop)
      ========================================================= */}
      <div className="relative z-10 lg:w-7/12 flex flex-col justify-between p-8 lg:p-14">
        {/* Logo no topo esquerdo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/25 border border-orange-400/30">
            <span className="font-black text-xl text-white tracking-tighter">
              I
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-wider text-lg text-white leading-none">
              INTERACT
            </span>
            <span className="text-[10px] tracking-[0.25em] text-slate-400 uppercase mt-1">
              Workspace
            </span>
          </div>
        </div>

        {/* Chamada no canto inferior esquerdo (Igual ao "SIGN IN TO YOUR ADVENTURE!") */}
        <div className="hidden lg:block mt-auto pt-64">
          <h2 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight uppercase text-white">
            ENTRE NA SUA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300">
              NOVA JORNADA!
            </span>
          </h2>
          <p className="text-slate-400 mt-3 max-w-md text-sm leading-relaxed">
            Conecte seu ambiente de trabalho e de casa em uma única plataforma
            rápida, moderna e sincronizada.
          </p>
        </div>
      </div>

      {/* =========================================================
          COLUNA DIREITA: Formulário de Login
      ========================================================= */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-gradient-to-t from-[#060B16] via-[#060B16]/90 to-transparent lg:bg-none">
        <div className="w-full max-w-md space-y-7 bg-[#0B1325]/80 lg:bg-[#0B1325]/50 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-slate-800/80 shadow-2xl">
          {/* Título Principal */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white uppercase">
              SIGN IN
            </h1>
            <p className="text-sm text-slate-300 mt-3 font-medium">
              Entre com o seu endereço de e-mail
            </p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input de E-mail */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seunome@email.com"
                className="w-full pl-12 pr-4 py-4 bg-[#131E36] border border-slate-700/70 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Input de Senha */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
                className="w-full pl-12 pr-4 py-4 bg-[#131E36] border border-slate-700/70 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Botão Principal em Gradiente Laranja */}
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 active:scale-[0.99] transition-all cursor-pointer"
            >
              Entrar
            </button>
          </form>

          {/* Divisor */}
          <div className="pt-3 border-t border-slate-800">
            <p className="text-xs text-slate-400 mb-4">Ou continue com</p>

            {/* Botões Sociais (Google e Facebook) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#16223B] hover:bg-[#1E2E4F] border border-slate-700/60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 17c1.9 3.9 5.8 7 10.4 7z"
                  />
                </svg>
                Google
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#16223B] hover:bg-[#1E2E4F] border border-slate-700/60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </button>
            </div>
          </div>

          {/* Rodapé de Termos */}
          <p className="text-xs text-slate-400 text-center sm:text-left">
            Ao entrar, você concorda com nossos{" "}
            <a
              href="#"
              className="text-orange-400 hover:text-orange-300 font-medium underline underline-offset-4"
            >
              Termos e Condições
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}