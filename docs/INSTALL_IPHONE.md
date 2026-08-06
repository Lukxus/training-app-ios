# Instalação pessoal no iPhone

Não é necessário publicar o app na App Store para usá-lo em um único iPhone. A compilação e a assinatura, porém, precisam ser feitas em um Mac com Xcode.

## Requisitos

- um Mac compatível com uma versão atual do Xcode;
- Xcode instalado pela Mac App Store;
- o iPhone e seu cabo USB na primeira instalação;
- uma Apple Account;
- XcodeGen para gerar o projeto a partir de `project.yml`.

## Gerar o projeto

No Terminal do Mac, dentro deste repositório:

```sh
brew install xcodegen
xcodegen generate
open TrainingApp.xcodeproj
```

O diretório `TrainingApp.xcodeproj` é gerado localmente e não deve ser versionado.

## Assinar com sua Apple Account

1. No Xcode, abra **Xcode → Settings → Accounts** e adicione sua Apple Account.
2. Selecione o projeto `TrainingApp` e o target `TrainingApp`.
3. Em **Signing & Capabilities**, mantenha **Automatically manage signing** ativado.
4. Em **Team**, escolha sua equipe pessoal.
5. Se o identificador já estiver em uso, troque `com.luizs.trainingapp` por um identificador exclusivo.

## Preparar o iPhone

1. Conecte o iPhone ao Mac e confirme **Confiar neste computador**.
2. Selecione o iPhone como destino na barra superior do Xcode.
3. Quando solicitado, abra **Ajustes → Privacidade e Segurança → Modo de Desenvolvedor** no iPhone.
4. Ative o modo, reinicie o aparelho e confirme a ativação após reiniciar.
5. No Xcode, pressione **Run** ou `⌘R`.

## Conta gratuita ou paga

Com a equipe pessoal gratuita, a Apple permite instalar e testar no próprio aparelho, mas o perfil expira após 7 dias. É necessário conectar novamente ao Xcode e reinstalar o app periodicamente.

O Apple Developer Program pago remove esse ciclo semanal e permite formas adicionais de distribuição, mas não é necessário para iniciar o desenvolvimento pessoal.

## HealthKit e Mi Fitness

Na primeira abertura, o app solicitará acesso ao Apple Saúde. Depois, no Mi Fitness, ative **Perfil → Dados de terceiros → Saúde** e permita as categorias desejadas. O acesso é sempre controlado pelo usuário no iPhone.

## Alertas no relógio Xiaomi

1. Permita notificações para o Training App no iPhone.
2. No Mi Fitness, abra o dispositivo e ative notificações de aplicativos.
3. Inclua o Training App na lista de aplicativos permitidos.
4. Nas configurações Bluetooth do dispositivo Xiaomi, mantenha o compartilhamento de notificações do sistema ativado.
5. Faça um teste curto antes da primeira corrida e confira os modos Não Perturbe e Sono.

