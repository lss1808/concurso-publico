# 📚 Concursos Públicos BR

Aplicativo web completo para estudo de concursos públicos brasileiros com banco de questões inteligente, geração por IA e editais em tempo real.

## ✨ Como funciona o banco de questões

O app usa uma estratégia em 3 camadas para chegar a 1000+ questões:

1. **Base fixa** — 30 questões reais de alta qualidade no código
2. **Auto-geração** — Ao iniciar um simulado, se faltar questões, a IA gera automaticamente mais questões no estilo da banca escolhida
3. **Cache persistente** — Todas as questões geradas são salvas no navegador (localStorage), acumulando ao longo do uso

> **Resultado:** começando com 30 questões, após alguns usos o banco cresce para centenas — chegando a 1000+ com uso contínuo.

## 🎯 Concursos cobertos

| Concurso | Órgão | Banca | Nível |
|----------|-------|-------|-------|
| INSS | Instituto Nacional do Seguro Social | CESPE | Médio |
| PRF | Polícia Rodoviária Federal | CESPE | Superior |
| PF | Polícia Federal | CESPE | Superior |
| Receita Federal | Receita Federal do Brasil | CESPE | Superior |
| TCU | Tribunal de Contas da União | CESPE | Superior |
| TRF | Tribunal Regional Federal | FCC | Médio |
| TRT | Tribunal Regional do Trabalho | FCC | Superior |
| Caixa | Caixa Econômica Federal | VUNESP | Médio |

## 📋 Funcionalidades

- **📝 Banco de Questões** — Questões reais + geração automática por IA quando necessário
- **🤖 Questões com IA** — Geração de 10 questões inéditas por matéria e nível (fácil/médio/difícil)
- **🔔 Concursos Abertos** — Lista atualizada em tempo real de editais abertos e previstos
- **🏛️ Explorar Concursos** — Bancas, matérias cobradas, vagas e salário por concurso
- **📊 Desempenho** — Taxa de acerto por concurso, matéria e banca
- **💡 Explicações detalhadas** — Por que a alternativa correta está certa e por que a sua (se errada) está errada

## 🚀 Como rodar localmente

```bash
git clone https://github.com/SEU_USUARIO/concursos-publicos-br.git
cd concursos-publicos-br
npm install
npm run dev
```

Acesse: `http://localhost:5173`

## 🏗️ Build para produção

```bash
npm run build
```

## ☁️ Deploy gratuito

### Vercel (recomendado — 1 clique)
1. Acesse [vercel.com](https://vercel.com) e importe o repositório
2. Configurações são detectadas automaticamente
3. Clique em **Deploy**

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

## 🛠️ Tecnologias

- **React 18** + **Vite**
- **Anthropic API** (claude-sonnet) — geração de questões e busca de concursos
- **localStorage** — persistência das questões geradas

## ⚠️ Nota sobre a API

A aba **Concursos Abertos** e as funcionalidades de **IA** usam a API da Anthropic diretamente do navegador.
Em produção, recomenda-se criar um backend proxy para proteger a chave de API.

## 📄 Licença

MIT
