# Aplicação de Reconhecimento Facial

Uma aplicação web simples para detecção de rostos em imagens usando a biblioteca tracking.js.

## 🚀 Funcionalidades

- ✅ Upload de imagens via botão ou arrastar e soltar (drag & drop)
- ✅ Detecção automática de um ou múltiplos rostos
- ✅ Visualização com retângulos destacando os rostos detectados
- ✅ Contador de rostos detectados
- ✅ Interface responsiva e amigável

## 📋 Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexão com a internet (para carregar a biblioteca tracking.js via CDN)

## 🔧 Como Usar

1. Abra o arquivo `index.html` em seu navegador web
2. Clique no botão "Escolher Imagem" ou arraste uma imagem para a área
3. Aguarde o processamento
4. Veja os rostos detectados destacados com retângulos verdes

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da aplicação
- **CSS3** - Estilização e layout responsivo
- **JavaScript** - Lógica de detecção
- **tracking.js** - Biblioteca de visão computacional para detecção facial

## 📁 Estrutura de Arquivos

```
.
├── index.html      # Página principal da aplicação
├── styles.css      # Estilos da interface
├── app.js          # Lógica de detecção facial
└── README.md       # Documentação
```

## 🎨 Características da Interface

- Design moderno com gradiente
- Feedback visual durante o processamento
- Contador de rostos detectados
- Responsivo para dispositivos móveis
- Suporte para arrastar e soltar imagens

## 📝 Como Funciona

1. O usuário seleciona uma imagem através do input de arquivo ou drag & drop
2. A imagem é carregada e desenhada em um elemento canvas
3. A biblioteca tracking.js analisa a imagem pixel por pixel
4. Os rostos são detectados usando algoritmos de visão computacional
5. Retângulos verdes são desenhados ao redor de cada rosto detectado
6. O número total de rostos é exibido

## 🔍 Detalhes Técnicos

A aplicação usa o `ObjectTracker` do tracking.js configurado para:
- **InitialScale**: 4 (escala inicial para detecção)
- **StepSize**: 2 (tamanho do passo para varredura)
- **EdgesDensity**: 0.1 (densidade de análise de bordas)

## ⚠️ Limitações

- A precisão da detecção depende da qualidade da imagem
- Funciona melhor com rostos frontais e bem iluminados
- Requer conexão com internet para carregar a biblioteca tracking.js

## 📱 Compatibilidade

Testado e funcional em:
- Google Chrome 90+
- Mozilla Firefox 88+
- Safari 14+
- Microsoft Edge 90+

## 🤝 Contribuindo

Sinta-se à vontade para contribuir com melhorias:
1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível para uso educacional.

## 👨‍💻 Autor

Desenvolvido como projeto de visão computacional usando tracking.js.
