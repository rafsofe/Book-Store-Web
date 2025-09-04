import FormPage from '../pages/FormPage'

describe('Desafio Frontend', () => {
  it('Preencher o formulário Practice Form', () => {
    const page = new FormPage()

    // Funções para gerar dados aleatórios
    const gerarNome = (tamanho) => {
      const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
      let nome = ''
      for (let i = 0; i < tamanho; i++) {
        nome += letras.charAt(Math.floor(Math.random() * letras.length))
      }
      return nome
    }
    const gerarTelefone = () => '9' + Math.floor(1000000000 + Math.random() * 900000000).toString()

    const randomFirstName = gerarNome(6)
    const randomLastName = gerarNome(8)
    const randomEmail = 'email' + Math.floor(Math.random() * 1000) + '@teste.com'
    const randomMobile = gerarTelefone()

    // Navegação
    page.abrirSite()
    page.clicarMenuForms()
    page.clicarSubmenuPracticeForm()
    page.validarTitulo()

    // Preencher formulário
    page.preencherFirstName(randomFirstName)
    page.preencherLastName(randomLastName)
    page.preencherEmail(randomEmail)
    page.selecionarGenero('Male')
    page.preencherMobile(randomMobile)
    page.selecionarDataNascimento('01', 'January', '2020')
    page.preencherAssuntos('Maths')
    page.selecionarHobbies('Sports')
    page.uploadArquivo('teste.txt')
    page.preencherEndereco('Rua teste, 10')
    page.selecionarEstado('NCR')
    page.selecionarCidade('Delhi')
    page.submeterFormulario()
    page.validarModal()
    page.fecharModal()
  })
})
