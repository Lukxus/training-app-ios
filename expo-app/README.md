# Training — versão Expo Go

Versão gratuita do aplicativo para desenvolvimento e uso no iPhone por meio do Expo Go, sem Mac e sem Apple Developer Program.

## Executar no Windows

```powershell
cd expo-app
npm.cmd install
npm.cmd start
```

Instale o **Expo Go** pela App Store e leia o QR Code exibido no terminal usando a câmera do iPhone. O computador e o iPhone devem estar na mesma rede Wi-Fi.

Se a rede local bloquear a conexão:

```powershell
npx.cmd expo start --tunnel
```

## Funcionalidades disponíveis

- início com ações grandes para corrida e academia;
- agenda semanal com diferentes esportes;
- execução série a série, descanso e PRs persistidos no aparelho;
- corrida intervalada com fases e cronômetro;
- notificações locais agendadas para tiros e recuperações;
- teste de espelhamento para o relógio Xiaomi.

## Relógio Xiaomi

No Mi Fitness, habilite notificações do aplicativo **Expo Go**. Os alertas são produzidos pelo nosso projeto, mas o iOS mostra o Expo Go como aplicativo de origem.

Use o botão **Perfil → Testar relógio Xiaomi** antes de começar uma corrida.

## Limitações desta versão

- o projeto abre dentro do Expo Go e não possui ícone independente;
- o Expo Go não permite integração com HealthKit;
- localização GPS em segundo plano não está disponível;
- métricas de distância e ritmo ainda não são coletadas.

## Validação

```powershell
npm.cmd run typecheck
npm.cmd run bundle:ios
```

