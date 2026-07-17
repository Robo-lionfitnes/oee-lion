# OEE Lion Fitness — Instalação como App no Celular

## O que está nesta pasta

| Arquivo | Função |
|---|---|
| `index.html` | O app do operador |
| `manifest.json` | Configuração do PWA (nome, ícone, cor) |
| `sw.js` | Service Worker (cache offline) |
| `icon-192.png` | Ícone do app (tela inicial) |
| `icon-512.png` | Ícone do app (alta resolução) |

---

## Passo a passo para publicar e instalar

### 1. Criar repositório no GitHub (gratuito)
1. Acesse **github.com** e crie uma conta (se não tiver)
2. Clique em **New repository**
3. Nome: `oee-lion` (ou qualquer nome)
4. Marque **Public**
5. Clique em **Create repository**

### 2. Fazer upload dos arquivos
1. Na página do repositório, clique em **uploading an existing file**
2. Arraste os 5 arquivos desta pasta (index.html, manifest.json, sw.js, icon-192.png, icon-512.png)
3. Clique em **Commit changes**

### 3. Ativar o GitHub Pages
1. No repositório, clique em **Settings**
2. No menu lateral, clique em **Pages**
3. Em "Source", selecione **Deploy from a branch**
4. Branch: **main** → pasta: **/ (root)**
5. Clique em **Save**
6. Aguarde ~1 minuto. A URL do app vai aparecer no topo da página:
   `https://SEU_USUARIO.github.io/oee-lion/`

### 4. Instalar no celular (Android)
1. Abra o Chrome no celular
2. Digite a URL do GitHub Pages
3. Aguarde carregar completamente
4. O Chrome vai mostrar um banner: **"Adicionar OEE Lion à tela inicial"**
   - Se não aparecer: toque nos 3 pontinhos → "Adicionar à tela inicial"
5. Confirme → o app aparece na tela inicial com ícone próprio ✓

### 5. Instalar no iPhone (iOS)
1. Abra o **Safari** (não Chrome) no iPhone
2. Digite a URL do GitHub Pages
3. Toque no botão de compartilhar (quadrado com seta)
4. Role e toque em **"Adicionar à Tela de Início"**
5. Confirme → ícone na tela inicial ✓

---

## Atualizar o app depois

Se precisar atualizar, basta substituir o `index.html` no GitHub.
Os operadores vão receber a atualização automaticamente.

---

## Cada operador precisa:
1. Acessar a mesma URL pelo celular
2. Instalar (passo 4 ou 5)
3. Na primeira abertura: configurar o BIN ID e Master Key do JSONBin
4. Fazer login com nome e robô

**O painel do gestor (oee_gestor_painel.html) não precisa ir para o GitHub
— fica no seu PC e acessa o mesmo JSONBin.**
