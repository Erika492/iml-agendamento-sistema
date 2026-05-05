## Para iniciar o servidor do Back-end, siga as instruções abaixo:

### **Pré-requisitos**:

Certifique-se de ter o Node.js e o npm (gerenciador de pacotes do Node.js) instalados em seu sistema. Você pode baixá-los no site oficial: **[Node.js](https://nodejs.org/)**.

### **Clonar o Repositório**:

```jsx
git clone <https://github.com/webacademyufac/hands-on-t3-edge-neo.git>
```

### **Configuração do Ambiente**:

Navegue até o diretório raiz da aplicação no terminal ou prompt de comando. Este é o diretório que contém o arquivo **`package.json`**.

### **Instalação de Dependências**:

Execute o seguinte comando para instalar as dependências listadas no **`package.json`**

```jsx
npm install
```

### **Configuração do Banco de Dados**:

Certifique-se de configurar corretamente o banco de dados e as variáveis de ambiente necessárias.

### **Configuração de Variáveis de Ambiente**:

Crie um arquivo **`.env`** no diretório raiz do projeto e adicione as variáveis de ambiente necessárias, como URLs do banco de dados, chaves de API, etc.

```jsx
Crie um arquivo .env na raíz do diretório e preencha os valores conforme o exemplo abaixo.

#Configurações do server
PORT=

#Configurações do banco de dados
DB_NAME=
DB_USERNAME=
DB_PASSWORD=
dialect=
host=
```

### **Iniciar o Servidor**:

```jsx
npm start
```

### **Verificação**:

Após executar o comando acima, verifique no terminal se não há mensagens de erro. O servidor deverá iniciar sem problemas e indicar que está rodando na porta especificada.

### **Acesso à API**:

 A API estará disponível para acesso em **`http://localhost:3000`** (ou na porta especificada no arquivo **`.env`**).

### **Teste de Requisições**:

Utilize um cliente de API (como o Postman) para fazer requisições à API e verificar se ela está funcionando corretamente.

### PARA MAIS INFORMAÇÕES ACESSE: https://broad-crepe-d6d.notion.site/Documenta-o-Back-end-9402c512557740c688dcf58ef3a25021?pvs=4 NO MESMO ENCONTRARÁ TODA DOCUMENTAÇÃO BACK-END ###


