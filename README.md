# Training App

Aplicativo pessoal para centralizar musculação, corrida e outras modalidades no iPhone.

## Objetivos do produto

- planejar a semana em um calendário único;
- executar treinos de academia série a série;
- registrar cargas, repetições e recordes pessoais;
- criar corridas intervaladas com alertas espelhados em relógios Xiaomi;
- importar e exportar dados de saúde por meio do HealthKit/Apple Saúde;
- manter os dados principais localmente no aparelho.

## Estado atual

O repositório contém o primeiro scaffold nativo em SwiftUI, incluindo:

- identidade visual preta e laranja;
- início com ações grandes para corrida e academia;
- agenda semanal recorrente;
- protótipo funcional de sessão intervalada;
- protótipo de execução de séries na academia;
- solicitação de permissões do HealthKit;
- agendamento de notificações locais para os intervalos da corrida.

Persistência, GPS, importação efetiva do Mi Fitness e testes no aparelho serão implementados nas próximas etapas.

## Versão gratuita no Expo Go

A versão utilizável sem Mac e sem Apple Developer Program está em [`expo-app`](expo-app). Ela roda dentro do Expo Go no iPhone e já contém agenda, academia, PRs, corrida intervalada e notificações locais.

No Windows:

```powershell
cd expo-app
npm.cmd install
npm.cmd start
```

Consulte [`expo-app/README.md`](expo-app/README.md) para a instalação e as limitações desta modalidade.

## Tecnologia

- SwiftUI
- iOS 17 ou posterior
- HealthKit
- UserNotifications
- projeto gerado com XcodeGen

## Abrir no Mac

```sh
brew install xcodegen
xcodegen generate
open TrainingApp.xcodeproj
```

As instruções completas estão em [docs/INSTALL_IPHONE.md](docs/INSTALL_IPHONE.md).
