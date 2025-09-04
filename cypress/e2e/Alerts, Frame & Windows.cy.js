import AlertsFrameWindowsPage from '../pages/AlertsFrameWindowsPage'

describe('Desafio Frontend', () => {
  it('Acessar Alerts, Frame & Windows', () => {
    const page = new AlertsFrameWindowsPage()

    // Navegação
    page.abrirSite()
    page.clicarMenuAlertsFrameWindows()
    page.clicarSubmenuBrowserWindows()

    // Validação do botão
    page.validarBotaoNewWindow()
  })
})
