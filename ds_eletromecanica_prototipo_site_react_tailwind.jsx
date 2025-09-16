<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DS Eletromecânica</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="min-h-screen text-gray-800 bg-white antialiased">
  <!-- Header -->
  <header class="sticky top-0 z-40 bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center text-white font-bold">DS</div>
        <div>
          <h1 class="text-lg font-semibold">DS Eletromecânica</h1>
          <p class="text-xs text-gray-500">Instalação, manutenção industrial e rebobinagem de motores</p>
        </div>
      </div>
      <nav class="hidden md:flex gap-6 items-center text-sm">
        <a href="#home" class="hover:text-blue-600">Home</a>
        <a href="#about" class="hover:text-blue-600">Sobre</a>
        <a href="#services" class="hover:text-blue-600">Serviços</a>
        <a href="#portfolio" class="hover:text-blue-600">Portfólio</a>
        <a href="#contact" class="hover:text-blue-600">Contato</a>
        <a href="https://instagram.com/seu_instagram" target="_blank" class="ml-4 inline-flex items-center gap-2 px-3 py-2 border rounded-md text-sm">@Instagram</a>
      </nav>
      <div class="md:hidden">
        <a href="https://wa.me/55XXXXXXXXXXX" target="_blank" class="inline-flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-md text-sm">WhatsApp</a>
      </div>
    </div>
  </header>

  <!-- Hero -->
  <main id="home" class="max-w-7xl mx-auto px-6 py-16">
    <section class="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 class="text-4xl font-extrabold leading-tight">Soluções em manutenção industrial e rebobinagem de motores</h2>
        <p class="mt-4 text-gray-600">Desde 2016 a <strong>DS Eletromecânica</strong> atua na instalação, manutenção preventiva, preditiva e corretiva de equipamentos industriais. Oferecemos serviços especializados em rebobinagem de motores, automação industrial e refrigeração.</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a href="https://wa.me/55XXXXXXXXXXX" target="_blank" class="inline-flex items-center gap-3 bg-green-500 text-white px-5 py-3 rounded-md font-medium">Orçar pelo WhatsApp</a>
          <a href="#portfolio" class="inline-flex items-center gap-2 px-5 py-3 border rounded-md text-sm">Ver portfólio</a>
        </div>
        <div class="mt-8 text-sm text-gray-500">
          <p><strong>Local:</strong> Rua Santo Antônio, Esplanada — Içara, SC</p>
          <p class="mt-1"><strong>Fundada:</strong> 2016</p>
        </div>
      </div>
      <div class="bg-gray-50 rounded-lg p-6 shadow-sm">
        <h3 class="text-lg font-semibold mb-4">Serviços rápidos</h3>
        <ul class="space-y-3 text-gray-700">
          <li><strong>⚙️ Manutenção preventiva e corretiva</strong><br><span class="text-sm text-gray-500">Inspeção, reparos e ajustes de esteiras, painéis e motores</span></li>
          <li><strong>🔧 Rebobinagem de motores</strong><br><span class="text-sm text-gray-500">Serviço técnico capacitado para diversas potências e polos</span></li>
          <li><strong>🤖 Automação industrial</strong><br><span class="text-sm text-gray-500">Projetos e instalação para aumento de produtividade</span></li>
        </ul>
      </div>
    </section>

    <!-- Sobre -->
    <section id="about" class="mt-20">
      <h3 class="text-2xl font-bold">Sobre a DS Eletromecânica</h3>
      <p class="mt-4 text-gray-600">A DS Eletromecânica atua desde 2016 no setor industrial com foco em manutenção elétrica e mecânica, refrigeração industrial e automação. Nossa equipe é formada por técnicos experientes, e trabalhamos com manutenção preventiva, preditiva e corretiva, oferecendo relatórios técnicos e soluções sob medida para cada cliente.</p>
    </section>

    <!-- Serviços -->
    <section id="services" class="mt-20">
      <h3 class="text-2xl font-bold">Nossos serviços</h3>
      <div class="mt-6 grid md:grid-cols-3 gap-6">
        <div class="p-6 border rounded-lg"><h4 class="font-semibold">Manutenção Industrial</h4><p class="mt-2 text-sm text-gray-600">Manutenção preventiva, preditiva e corretiva.</p></div>
        <div class="p-6 border rounded-lg"><h4 class="font-semibold">Rebobinagem de motores</h4><p class="mt-2 text-sm text-gray-600">Rebobinagem profissional para motores de baixa a alta potência.</p></div>
        <div class="p-6 border rounded-lg"><h4 class="font-semibold">Automação Industrial</h4><p class="mt-2 text-sm text-gray-600">Projetos de automação, instalação de CLPs e sensores.</p></div>
      </div>
    </section>

    <!-- Portfólio -->
    <section id="portfolio" class="mt-20">
      <h3 class="text-2xl font-bold">Portfólio — clientes atendidos</h3>
      <div class="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div class="p-6 border rounded-lg">Cliente A — Supermercado</div>
        <div class="p-6 border rounded-lg">Cliente B — Indústria alimentícia</div>
        <div class="p-6 border rounded-lg">Cliente C — Linha de produção</div>
      </div>
    </section>

    <!-- Contato -->
    <section id="contact" class="mt-20 mb-20">
      <h3 class="text-2xl font-bold">Contato</h3>
      <p class="mt-3 text-gray-600">Entre em contato pelo WhatsApp para orçamento rápido ou acompanhe nossos trabalhos no Instagram.</p>
      <div class="mt-6 flex gap-4">
        <a href="https://wa.me/55XXXXXXXXXXX" target="_blank" class="inline-flex items-center gap-3 bg-green-500 text-white px-4 py-3 rounded-md">Abrir WhatsApp</a>
        <a href="https://instagram.com/seu_instagram" target="_blank" class="inline-flex items-center gap-3 px-4 py-3 border rounded-md">Ver Instagram</a>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="bg-gray-50 border-t py-8">
    <div class="max-w-7xl mx-auto px-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <div class="font-semibold">DS Eletromecânica</div>
        <div>Rua Santo Antônio, Esplanada — Içara, SC</div>
      </div>
      <div class="flex items-center gap-4">
        <a href="https://instagram.com/seu_instagram" target="_blank" class="hover:text-blue-600">Instagram</a>
        <a href="https://wa.me/55XXXXXXXXXXX" target="_blank" class="hover:text-green-600">WhatsApp</a>
      </div>
    </div>
  </footer>
</body>
</html>
