function status(request, response) {
  response.status(200).json({ chave: "Teste API Aplicação" });
}

export default status;
