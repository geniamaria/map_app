# 🌍 Real-Time Map Application

Esta aplicação web permite visualizar, em tempo real, a localização geográfica de múltiplos utilizadores conectados simultaneamente.

Ao aceder ao sistema, o utilizador autoriza o acesso à sua localização, e as suas coordenadas (latitude e longitude) são automaticamente exibidas num mapa interativo. Ao mesmo tempo, é possível visualizar as coordenadas de todos os outros utilizadores conectados naquele momento, com atualizações em tempo real.

A aplicação utiliza comunicação em tempo real baseada em WebSockets, garantindo que qualquer alteração de localização ou conexão/desconexão de utilizadores seja refletida instantaneamente no mapa.

Além disso, o sistema inclui:
- Diferenciação visual entre o utilizador atual e os restantes (marcadores com cores distintas)
- Exibição direta das coordenadas no mapa
- Cálculo de distância entre utilizadores
- Visualização de ligação (linha) entre utilizadores no mapa

Este projeto foi desenvolvido como parte de um desafio técnico, demonstrando competências em desenvolvimento full stack, integração de APIs de geolocalização e comunicação em tempo real.

---

## 🚀 Tecnologias Utilizadas

- Frontend: React + React-Leaflet
- Backend: Node.js + Express
- Comunicação em tempo real: Socket.IO
- Geolocalização: API do navegador
- Mapa: Leaflet + OpenStreetMap

---

## 🎯 Funcionalidades

- Visualização de mapa interativo
- Detecção automática da localização do utilizador
- Exibição de múltiplos utilizadores conectados
- Atualização em tempo real
- Diferenciação de utilizadores no mapa
- Cálculo de distâncias entre utilizadores
- Representação visual de conexões no mapa

---

## 🌐 Deploy

A aplicação está disponível online e pode ser acedida através do seguinte link:

Frontend: https://map-app-frontend.vercel.app  
Backend: https://map-app-realtime.onrender.com
