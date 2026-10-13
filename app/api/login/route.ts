import { NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';

const BASE_URL = "http://tiasrvsob01:5000";

export async function POST(request: Request) {
  console.log("\n=================== NOVA TENTATIVA DE LOGIN ===================");
  try {
    const body = await request.json();
    console.log("[1] Dados recebidos da tela:", { email: body.email, hasPassword: !!body.password });

    // =================================================================
    // BYPASS DE DESENVOLVIMENTO (Para codar em casa fora da rede da empresa)
    // =================================================================
    if (body.email === 'admin' && body.password === 'admin') {
      console.log("[!] BYPASS ATIVADO: Credenciais locais detectadas. Ignorando ifm moneo.");
      
      const response = NextResponse.json({ success: true, redirect: "/dashboard" });
      
      // Cria um cookie de mentira apenas para o Next.js saber que estamos logados
      response.cookies.set('interact_session', 'sessao_falsa_admin_123', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24,
        path: '/',
      });

      return response;
    }
    // =================================================================

    // Se não for admin/admin, segue o fluxo normal tentando bater no moneo
    const client = axios.create({
      maxRedirects: 5,
      validateStatus: () => true,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json, text/plain, */*"
      }
    });

    console.log("[2] Iniciando handshake (GET /shell) com:", BASE_URL);
    const respShell = await client.get(`${BASE_URL}/shell`);
    
    const setCookieHeader = respShell.headers['set-cookie'] || [];
    let xsrfToken = "";
    let savedCookies: string[] = [];

    setCookieHeader.forEach((cookieStr: string) => {
      savedCookies.push(cookieStr.split(';')[0]);
      if (cookieStr.includes('XSRF-TOKEN=')) {
        xsrfToken = cookieStr.split('XSRF-TOKEN=')[1].split(';')[0];
      }
    });

    console.log(`[+] Status do GET /shell: ${respShell.status}`);
    const currentUrl = respShell.request?.res?.responseUrl || respShell.config.url;

    if (!currentUrl || !currentUrl.includes("ReturnUrl=")) {
      console.log("[-] FALHA: Não achou ReturnUrl na resposta do moneo.");
      return NextResponse.json({ error: "ReturnUrl não encontrado no servidor." }, { status: 400 });
    }

    const returnUrl = decodeURIComponent(currentUrl.split("ReturnUrl=")[1]);
    
    if (!xsrfToken) {
       console.log("[-] AVISO: XSRF-TOKEN ainda não foi encontrado!");
    } else {
       console.log(`[+] XSRF-TOKEN capturado: ${xsrfToken.substring(0, 10)}...`);
    }

    console.log("[3] Fazendo o POST de Autenticação no moneo...");
    const signinUrl = `${BASE_URL}/authorizationprovider/Account/v2/SignIn`;
    const payload = { 
      username: body.email, 
      password: body.password, 
      rememberMe: body.rememberMe || false, 
      returnUrl: returnUrl 
    };
    
    const headers = { 
      "Content-Type": "application/json", 
      "X-XSRF-TOKEN": xsrfToken, 
      "Cookie": savedCookies.join('; '),
      "Referer": currentUrl, 
      "X-Requested-With": "XMLHttpRequest" 
    };

    const respAuth = await client.post(signinUrl, payload, { headers });
    console.log(`[+] Status da resposta SignIn: ${respAuth.status}`);
    
    if (respAuth.status !== 200) {
      console.log(`[-] FALHA NO LOGIN! O moneo devolveu erro ${respAuth.status}`);
      return NextResponse.json({ error: "E-mail ou senha incorretos." }, { status: 401 });
    }

    console.log("[4] Login aprovado. Acessando formulário invisível...");
    
    const authSetCookie = respAuth.headers['set-cookie'] || [];
    authSetCookie.forEach((cookieStr: string) => {
      savedCookies.push(cookieStr.split(';')[0]);
    });

    const redirectTarget = respAuth.data.redirectUrl || respAuth.data.returnUrl || returnUrl;
    const targetUrl = redirectTarget.startsWith("http") ? redirectTarget : `${BASE_URL}${redirectTarget}`;

    const respAuthGet = await client.get(targetUrl, {
      headers: { "Cookie": savedCookies.join('; ') }
    });
    
    const $ = cheerio.load(respAuthGet.data);
    const form = $('form');
    
    if (form.length > 0) {
      const action = form.attr('action') || '';
      const postUrl = action.startsWith("http") ? action : `${BASE_URL}${action}`;
      
      const formData = new URLSearchParams();
      form.find('input').each((i, el) => {
        const name = $(el).attr('name');
        const value = $(el).attr('value');
        if (name) formData.append(name, value || '');
      });

      const finalPost = await client.post(postUrl, formData, {
        headers: { 
          "Content-Type": "application/x-www-form-urlencoded",
          "Cookie": savedCookies.join('; ')
        }
      });
      
      const finalSetCookie = finalPost.headers['set-cookie'] || [];
      finalSetCookie.forEach((cookieStr: string) => {
        savedCookies.push(cookieStr.split(';')[0]);
      });
    }

    console.log("[5] SUCESSO ABSOLUTO! Sessão criada.");
    
    const response = NextResponse.json({ success: true, redirect: "/dashboard" });
    
    response.cookies.set('interact_session', savedCookies.join('; '), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return response;

  } catch (error: any) {
    console.error("\n[X] ERRO CATASTRÓFICO NA API:", error.message);
    return NextResponse.json({ error: "Falha de comunicação com o servidor ifm moneo." }, { status: 500 });
  }
}