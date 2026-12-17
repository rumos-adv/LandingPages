/* DECISÃO DO TITULAR (Rod, 31/10/2026, reafirmada em 04/11/2026): o site mede por padrão,
   sem aviso de cookies, enquanto o tráfego for pequeno. Quem quiser recusar usa
   "Preferências de privacidade" no rodapé, e a recusa é respeitada. NÃO reverter para
   consentimento prévio (opt-in) sem pedido explícito do Rod. Ver /DECISOES.md. */
(function () {
  'use strict';
  // One explicit, finite public-site scope. Historical assets remain immutable and unreferenced.
  var ROUTES = {"/artigos/99food-cupom-campanha-desconto-produtos":"gtm","/artigos/99food-cupom-limite-custo-restaurante":"gtm","/artigos/99food-preco-prato-comissao-paridade":"gtm","/artigos/99food-marketing-inteligente-volta-prato-excluido":"gtm","/artigos/99food-cupom-venda-depois-saida-campanha":"gtm","/artigos/99food-cupom-subsidio-regulamento-sumiu":"gtm","/artigos/99food-cupom-bebida-hamburguer-promocao":"gtm","/artigos/99food-cupom-prato-fora-campanha-contestar":"gtm","/artigos/99food-devolucao-sobremesa-cupom-almoco":"gtm","/artigos/99food-fechar-caixa-pagamento-entrega-frete":"gtm","/artigos/99food-fechar-caixa-vendas-recebidas-entrega":"gtm","/artigos/99food-pagamento-maquininha-restaurante-repasse":"gtm","/artigos/99food-pix-entrega-compensacao-duplicada":"gtm","/artigos/99food-frete-subsidiado-dinheiro-entrega":"gtm","/artigos/99food-entrega-propria-desconto-frete":"gtm","/artigos/99food-entrega-restaurante-sem-rastreio-prova":"gtm","/artigos/99food-pedidos-entregues-diferenca-fatura":"gtm","/artigos/99food-bebida-faltou-reembolso-combo":"gtm","/artigos/99food-reembolso-duas-vezes-fatura":"gtm","/artigos/99food-ultimo-repasse-compensacao-encerrar-loja":"gtm","/artigos/rappi-retail-relatorio-campanha-fallback-payless":"gtm","/artigos/rappi-fallback-no-cashless-prazos-relatorios":"gtm","/artigos/rappi-fallback-entregador-pagou-desconto":"gtm","/artigos/rappi-cartao-pedido-pago-dinheiro-fallback":"gtm","/artigos/rappi-payless-autorizacao-validacao-retirada":"gtm","/artigos/rappi-cupom-venda-apos-saida-prazo":"gtm","/artigos/rappi-cupom-devolucao-item-fora-promocao":"gtm","/artigos/rappi-cupom-produtos-nao-inscritos-credito":"gtm","/artigos/rappi-comissao-negociada-base-devolucao":"gtm","/artigos/rappi-reinvestimento-desconto-maior-valor-confirmado":"gtm","/artigos/delivery-multa-reclamacoes-atrasos-contestar":"gtm","/artigos/delivery-multa-indice-reclamacoes-pedidos":"gtm","/artigos/99food-regra-nova-multa-pedidos-anteriores":"gtm","/artigos/99food-desconto-reclamacoes-entregas-no-prazo":"gtm","/artigos/rappi-reclamacoes-mudanca-contrato-mes":"gtm","/artigos/rappi-desconto-reclamacoes-sem-lista-pedidos":"gtm","/artigos/aplicativo-reclamacoes-anexo-unico-mudanca-contrato":"gtm","/artigos/delivery-atrasos-varios-pedidos-protocolo-unico":"gtm","/artigos/delivery-reclamacoes-feriado-responsavel-turno":"gtm","/artigos/rappi-prazo-documentos-procon-loja":"gtm","/artigos/procon-campinas-cip-recesso-prazo-rappi":"gtm","/artigos/99food-notas-avaliacoes-contestar-privacidade":"gtm","/artigos/99food-duas-marcas-cozinha-cadastro-duplicado":"gtm","/artigos/99food-segunda-loja-responsabilidade-conta":"gtm","/artigos/99food-nota-caiu-media-avaliacoes-90-dias":"gtm","/artigos/99food-nota-atraso-entrega-contestar":"gtm","/artigos/99food-avaliacoes-negativas-iguais-revisao":"gtm","/artigos/99food-avaliacao-telefone-funcionario-remocao":"gtm","/artigos/99food-resposta-avaliacao-telefone-entregador":"gtm","/artigos/marketplace-erro-preco-promocao-pedido-entregue":"gtm","/artigos/amazon-promocao-preco-errado-pedidos-ja-feitos":"gtm","/artigos/marketplace-desconto-plataforma-erro-preco-origem":"gtm","/artigos/marketplace-preco-erp-cancelamento-campanha":"gtm","/artigos/compra-cobranca-preco-cem-vezes-maior":"gtm","/artigos/promocao-erro-centavos-cobranca-pedido-enviado":"gtm","/artigos/preco-errado-pagamento-maior-produto-entregue":"gtm","/artigos/cancelamento-marketplace-apos-postagem-parar-entrega":"gtm","/artigos/promocao-cancelada-erro-preco-pedido-em-transito":"gtm","/artigos/erro-preco-pedido-entregue-cobrar-diferenca":"gtm","/artigos/rappi-cancelamento-promocao-produto-entregue":"gtm","/artigos/marketplace-campanha-cancelada-depois-entrega-cliente":"gtm","/artigos/olist-ativar-encerrar-campanha-preco-anuncio":"gtm","/artigos/agencia-antecipar-preco-promocao-variacao":"gtm","/artigos/olist-preco-promocional-enviado-antes-ativacao":"gtm","/artigos/olist-campanha-inativa-inicio-hoje":"gtm","/artigos/olist-remover-campanha-desconto-continua-anuncio":"gtm","/artigos/whatsapp-loja-teste-envio-depois-revisao":"gtm","/artigos/whatsapp-aviso-antigo-fila-nova-tentativa":"gtm","/artigos/whatsapp-responde-mas-nao-inicia-conversa-aviso-sumiu":"gtm","/artigos/whatsapp-revisao-falha-uma-atendente":"gtm","/artigos/whatsapp-teste-gerente-chamado-loja":"gtm","/artigos/whatsapp-integracao-aviso-retirada-encomenda":"gtm","/artigos/venda-whatsapp-contrato-desistencia-estorno":"gtm","/artigos/whatsapp-mensagens-temporarias-copia-contrato-venda":"gtm","/artigos/whatsapp-parar-ofertas-pedido-balcao":"gtm","/artigos/desistencia-compra-whatsapp-exigir-telefone":"gtm","/artigos/arrependimento-compra-online-estorno-travado":"gtm","/artigos/localizar-estorno-whatsapp-sem-numero-cartao":"gtm","/artigos/pagbank-erro-404-pagamento-cobrar-novamente":"gtm","/artigos/loja-dados-clientes-enviados-pessoa-errada-anpd":"gtm","/artigos/endereco-cliente-whatsapp-enviado-outro-comprador":"gtm","/artigos/vazamento-mensagens-loja-aviso-antes-laudo":"gtm","/artigos/encarregado-outra-empresa-grupo-comunicar-anpd":"gtm","/artigos/vazamento-loja-sem-contato-clientes-aviso-amplo":"gtm","/artigos/registro-incidente-dados-nao-comunicado-anpd":"gtm","/artigos/aceite-site-agencia-catalogo-dominio-pedidos":"gtm","/artigos/contrato-agencia-dominio-br-renovacao-email":"gtm","/artigos/entrega-site-transferencia-dominio-saci-adm":"gtm","/artigos/dominio-br-vencido-disputa-cancelamento-agencia":"gtm","/artigos/migracao-loja-link-oferta-produto-mais-caro":"gtm","/artigos/rappi-catalogo-mestre-fotos-licenca-vencida":"gtm","/artigos/aceite-agencia-loja-nova-pedidos-antigos-sumiram":"gtm","/artigos/planilha-shopify-contar-pedidos-distintos-migracao":"gtm","/artigos/migracao-catalogo-agencia-pedidos-contestados":"gtm","/artigos/shopify-csv-autorizacao-cartao-evento-pagamento":"gtm","/artigos/trocar-erp-backup-contador-suporte-licencas":"gtm","/artigos/reduzir-licencas-renovacao-suporte-usuarios-ativos":"gtm","/artigos/erp-fora-de-linha-suporte-validade-tecnica":"gtm","/artigos/cancelar-bling-testar-copia-novo-contador":"gtm","/artigos/conta-azul-cancelada-backup-sem-mensalidade":"gtm","/artigos/conta-azul-bloqueada-fornecedores-contas-pagar":"gtm","/artigos/conta-azul-backup-email-antigo-contador":"gtm","/artigos/conta-azul-backup-trimestre-enviar-contador":"gtm","/artigos/olist-pedidos-filial-faturamento-parcial-nota":"gtm","/artigos/olist-filial-pedidos-pagos-sem-nfe-preservar-registros":"gtm","/artigos/integrador-corrigido-verificar-pedidos-antigos-filial":"gtm","/artigos/olist-nfe-autorizada-homologacao-despacho":"gtm","/artigos/olist-faturamento-parcial-novo-pedido-nfe":"gtm","/artigos/inpi-renovacao-marca-prova-uso-caducidade":"gtm","/artigos/registro-marca-vencido-compra-loja-prazo-inpi":"gtm","/artigos/inpi-prova-uso-marca-cabecalho-nota-fiscal":"gtm","/artigos/inpi-prova-uso-marca-notas-franqueado":"gtm","/artigos/inpi-catalogo-site-antigo-provar-uso-marca":"gtm","/artigos/whatsapp-loja-bloqueado-pedidos-entregas":"gtm","/artigos/whatsapp-loja-envios-limitados-confirmar-entrega":"gtm","/artigos/whatsapp-atendente-falha-confirmar-pedidos":"gtm","/artigos/whatsapp-bloqueado-preservar-conversas-pedidos":"gtm","/artigos/whatsapp-invadido-cobranca-falsa-banimento-loja":"gtm","/artigos/troca-celular-whatsapp-business-prova-linha":"gtm","/artigos/whatsapp-empresa-bloqueado-apos-instalacao-crm":"gtm","/artigos/disparo-whatsapp-loja-autorizacao-equipe":"gtm","/artigos/whatsapp-bloqueado-anuncio-ativo-provar-prejuizo":"gtm","/artigos/whatsapp-decisao-reativacao-pedidos-nao-chegam":"gtm","/artigos/whatsapp-banido-novamente-decisao-anterior":"gtm","/artigos/dominio-loja-agencia-titularidade-avisos":"gtm","/artigos/dominio-perdido-aviso-pagamento-email-antigo":"gtm","/artigos/dominio-agencia-email-recuperacao-inativo":"gtm","/artigos/agencia-devolveu-dominio-avisos-email-antigo":"gtm","/artigos/venda-loja-uso-marca-vendedor-dominio":"gtm","/artigos/compra-loja-transferencia-dominio-agencia":"gtm","/artigos/compra-loja-recuperar-dominio-sem-email":"gtm","/artigos/registro-br-irregularidade-cnpj-prazo-correcao":"gtm","/artigos/dominio-vencido-negociacao-agencia-liberacao":"gtm","/artigos/dominio-br-vencido-reclamacao-ompi-registro":"gtm","/artigos/acordo-agencia-dominio-br-arquivamento-ompi":"gtm","/artigos/troca-plataforma-loja-pedidos-antigos-anexos":"gtm","/artigos/troca-loja-virtual-pedidos-ultima-venda":"gtm","/artigos/agencia-migracao-pedidos-cobranca-extra-sem-preco":"gtm","/artigos/migracao-loja-planilha-pedidos-aceite-agencia":"gtm","/artigos/migracao-loja-pdf-danfe-guardar-xml-nfe-sp":"gtm","/artigos/woocommerce-migracao-fotos-clientes-encomendas":"gtm","/artigos/planilha-sem-anexos-reativar-loja-artes":"gtm","/artigos/nuvemshop-cancelar-loja-chargeback-aberto":"gtm","/artigos/chargeback-comprovante-entrega-perdido-migracao":"gtm","/artigos/vendas-contestadas-custo-reativacao-loja-agencia":"gtm","/artigos/nuvemshop-reativar-loja-exportar-vendas-custo":"gtm","/artigos/pedido-pago-nota-ausente-duplicada-erp-sp":"gtm","/artigos/pedido-pago-nfe-sumiu-erp-consulta-sefaz":"gtm","/artigos/duas-nfe-mesma-venda-cancelamento-sp":"gtm","/artigos/shopee-pedido-pago-sem-nota-olist-envio":"gtm","/artigos/olist-multiempresa-filial-sem-nota-matriz":"gtm","/artigos/filial-sem-nfe-erp-integrador-processamento-duplo":"gtm","/artigos/yampi-olist-integracao-duplicada-duas-notas":"gtm","/artigos/erp-venda-processada-duas-vezes-preservar-fila":"gtm","/artigos/troca-integrador-nfe-preservar-historico-vendas":"gtm","/artigos/erp-registros-falha-nfe-prazo-seis-meses":"gtm","/artigos/atualizacao-erp-teste-recuperacao-nfe":"gtm","/artigos/transferir-marca-inpi-venda-empresa-registros":"gtm","/artigos/vender-marca-manter-outra-parecida-inpi":"gtm","/artigos/marcas-parecidas-empresas-mesmos-socios-inpi":"gtm","/artigos/marca-matriz-filial-alteracao-cadastro-inpi":"gtm","/artigos/venda-marca-diretor-aprovacao-socios-inpi":"gtm","/artigos/cessao-parte-marca-assinatura-cotitular":"gtm","/artigos/holding-receber-marca-controlada-atividade":"gtm","/artigos/transferencia-pedido-marca-antes-publicacao-oposicao":"gtm","/artigos/marca-penhorada-transferencia-outras-marcas":"gtm","/artigos/marca-arrematada-inpi-ordem-judicial-anotacao":"gtm","/artigos/inpi-cancelou-marca-apos-cessao-recurso":"gtm","/artigos/assembleia-condominio-convocacao-votos-ata":"gtm","/artigos/prestacao-contas-condominio-sindico-conselho":"gtm","/artigos/condominio-vazamento-reparo-urgente-quem-paga":"gtm","/artigos/obra-condominio-medicao-entrega-garantia":"gtm","/artigos/condominio-contratos-portaria-elevadores":"gtm","/artigos/loja-condominio-rateio-despesas-cobranca":"gtm","/artigos/sindico-nao-convocou-assembleia-anual":"gtm","/artigos/assembleia-hibrida-teste-plataforma-voto-duplicado":"gtm","/artigos/assembleia-condominio-procuracao-limite-valor-obra":"gtm","/artigos/procuracao-assembleia-virtual-ja-iniciada":"gtm","/artigos/assembleia-virtual-sala-caiu-votacao-continuou":"gtm","/artigos/assembleia-condominio-mesma-unidade-dois-votos":"gtm","/artigos/assembleia-seis-a-cinco-fracoes-ideais":"gtm","/artigos/ata-condominio-divergente-resultado-votacao":"gtm","/artigos/assembleia-condominio-sessao-permanente-obra":"gtm","/artigos/mudar-voto-continuacao-assembleia-condominio":"gtm","/artigos/condominio-guarda-notas-obra-contas-aprovadas":"gtm","/artigos/administradora-condominio-desconto-compra-prestacao-contas":"gtm","/artigos/administradora-delegou-assinatura-contrato-condominio":"gtm","/artigos/administradora-audiencia-acordo-construtora-condominio":"gtm","/artigos/sindico-obra-dentro-orcamento-ressarcimento":"gtm","/artigos/sindico-comissao-indicacao-fornecedor":"gtm","/artigos/empresa-contratada-data-saida-sindico-sociedade":"gtm","/artigos/conselho-fiscal-pagamento-empresa-sindico":"gtm","/artigos/reparo-urgente-empresa-sindico-unico-orcamento":"gtm","/artigos/aprovacao-contas-contrato-empresa-sindico":"gtm","/artigos/obra-condominio-paga-conferir-medicoes":"gtm","/artigos/novo-sindico-termo-conclusao-obra-ja-paga":"gtm","/artigos/condominio-defeito-obra-medida-ja-paga":"gtm","/artigos/empreitada-prazo-medicao-assinatura-boletim":"gtm","/artigos/obra-condominio-metragem-extra-acompanhamento-engenheiro":"gtm","/artigos/retomada-obra-condominio-art-engenheiro":"gtm","/artigos/devolucao-caucao-obra-condominio-quitacao":"gtm","/artigos/garantia-obra-condominio-vencendo-vistoria":"gtm","/artigos/infiltracao-origem-desconhecida-garantia-condominio":"gtm","/artigos/construtora-exige-quitacao-antes-reparo-infiltracao":"gtm","/artigos/agua-cobertura-reparo-urgente-assembleia":"gtm","/artigos/terraco-cobertura-infiltracao-apartamento-inferior":"gtm","/artigos/mancha-teto-loja-vizinho-condominio":"gtm","/artigos/vazamento-acesso-deposito-loja-vizinha":"gtm","/artigos/reembolso-conserto-prumada-troca-revestimento":"gtm","/artigos/saldo-obra-fachada-reparo-urgente-garagem":"gtm","/artigos/reforma-inquilino-cano-rompido-condominio":"gtm","/artigos/reforma-loja-rachaduras-apartamento-superior":"gtm","/artigos/escavacao-terreno-vizinho-muro-condominio":"gtm","/artigos/muro-vizinho-risco-garagem-condominio":"gtm","/artigos/portaria-condominio-reajuste-antes-aniversario":"gtm","/artigos/reajuste-portaria-condominio-reducao-posto":"gtm","/artigos/portaria-ameaca-interromper-servico-reajuste":"gtm","/artigos/troca-portaria-aviso-investimentos-equipamentos":"gtm","/artigos/fim-contrato-portaria-equipamentos-no-predio":"gtm","/artigos/condominio-troca-elevador-contrato-locacao":"gtm","/artigos/elevador-alugado-compra-obrigatoria-preco-final":"gtm","/artigos/elevador-alugado-parado-manutencao-exclusiva":"gtm","/artigos/trocar-manutencao-sem-perder-locacao-elevador":"gtm","/artigos/elevador-falhas-repetidas-rescisao-manutencao":"gtm","/artigos/condominio-corredor-carga-uso-exclusivo-lojas":"gtm","/artigos/loja-terrea-elevador-fracao-ideal-rateio":"gtm","/artigos/portaria-encomendas-loja-comprovar-servico":"gtm","/artigos/loja-sem-boleto-condominio-cotas-antigas-prescricao":"gtm","/artigos/assembleia-inclusao-loja-rateio-dois-tercos":"gtm","/artigos/lojas-mesmo-predio-duas-cotas-condominio":"gtm","/artigos/construtora-desconto-condominio-unidades-nao-vendidas":"gtm","/artigos/ata-assembleia-obra-aprovacao-taxa-extra":"gtm","/artigos/cobranca-condominio-honorarios-contratuais-20-por-cento":"gtm","/artigos/execucao-cota-condominial-planilha-boletos-prova":"gtm","/artigos/empresa-pagou-boleto-falso":"gtm","/artigos/boleto-fornecedor-outro-beneficiario-factoring":"gtm","/artigos/intimacao-protesto-empresa-prazo-cancelamento":"gtm","/artigos/servico-entregue-cliente-nao-pagou-medicao":"gtm","/artigos/duplicata-venda-prazo-aceite-abatimento":"gtm","/artigos/vendi-duplicata-cliente-pediu-prazo-ou-pagou-loja":"gtm","/artigos/boleto-suspeito-cancelar-pagamento-empresa":"gtm","/artigos/boleto-falso-qr-code-pix-med":"gtm","/artigos/boleto-falso-tres-bancos-comunicacao-fraude":"gtm","/artigos/boleto-falso-beneficiario-tela-confirmacao":"gtm","/artigos/golpe-boleto-valor-nota-dados-vazamento":"gtm","/artigos/boleto-falso-provas-alem-prints":"gtm","/artigos/paguei-boleto-fornecedor-nao-recebeu":"gtm","/artigos/boleto-falso-email-habitual-fornecedor":"gtm","/artigos/alerta-boleto-falso-pagamento-protesto":"gtm","/artigos/fornecedor-mudou-banco-conferir-boleto":"gtm","/artigos/boleto-beneficiario-diferente-fornecedor":"gtm","/artigos/fornecedor-antecipou-nota-pagar-factoring":"gtm","/artigos/nota-filial-aviso-matriz-boleto-factoring":"gtm","/artigos/duas-empresas-cobram-duplicata-consignacao":"gtm","/artigos/cessoes-mesmo-credito-escritura-publica":"gtm","/artigos/paguei-factoring-fornecedor-cobra-nota":"gtm","/artigos/fornecedor-ameaca-suspender-entrega-boleto":"gtm","/artigos/intimacao-protesto-empresa-prazo-cartorio":"gtm","/artigos/intimacao-protesto-mensagem-sem-resposta":"gtm","/artigos/protesto-pedido-prazo-manter-desconto":"gtm","/artigos/protesto-codigo-20-cnab-retirada-titulo":"gtm","/artigos/protesto-boleto-pago-dia-encerramento-conta":"gtm","/artigos/liminar-sustacao-protesto-revogada-nova-intimacao":"gtm","/artigos/parcelamento-cartorio-cancelamento-protesto-primeira-parcela":"gtm","/artigos/boleto-falso-estorno-parcial-protesto-continua":"gtm","/artigos/pedido-compra-prazo-pagamento-divergente-proposta":"gtm","/artigos/medicao-aprovada-gestor-rejeitada-portal":"gtm","/artigos/medicao-recusada-portal-sem-email-prazo":"gtm","/artigos/medicao-aprovada-apos-corte-nova-nota":"gtm","/artigos/cliente-recusou-parte-servicos-cobrar-restante":"gtm","/artigos/desconto-conserto-outra-obra-fatura-aprovada":"gtm","/artigos/cliente-interrompeu-projeto-cobrar-parte-pronta":"gtm","/artigos/financeiro-custo-baixa-protesto-aceite-servico":"gtm","/artigos/contrato-notas-prova-execucao-servico":"gtm","/artigos/duplicata-unica-tres-faturas-cliente":"gtm","/artigos/antecipar-uma-parcela-duplicata-serie":"gtm","/artigos/desconto-meta-mensal-valor-duplicata":"gtm","/artigos/duplicata-papel-prazo-devolver-aceite":"gtm","/artigos/email-pedido-prazo-aceite-duplicata":"gtm","/artigos/duplicata-prorrogada-sem-consulta-avalista":"gtm","/artigos/taxa-comprador-negociar-duplicata-fornecedor":"gtm","/artigos/nota-devolucao-mercadoria-abatimento-duplicata":"gtm","/artigos/cheque-duas-duplicatas-provar-quitacao":"gtm","/artigos/avisar-cessao-uma-duplicata-pagamentos-agendados":"gtm","/artigos/duplicata-cedida-trocar-cnpj-devedor":"gtm","/artigos/duplicata-cedida-devolucao-parcial-novo-prazo":"gtm","/artigos/duplicata-cedida-boleto-novo-prazo-corrigir":"gtm","/artigos/cedi-credito-cliente-pediu-prazo-recompra":"gtm","/artigos/duplicata-cedida-cliente-pagou-conta-antiga":"gtm","/artigos/duplicata-cedida-pagamento-cobriu-limite-banco":"gtm","/artigos/duplicata-paga-loja-financeira-devolucao":"gtm","/artigos/vendas-maquininha-retidas-banco":"gtm","/artigos/conta-pj-encerrada-boletos-cobrancas":"gtm","/artigos/amazon-repasse-nao-caiu-conta":"gtm","/artigos/amazon-fba-estoque-loja-suspensa":"gtm","/artigos/hotmart-saque-bloqueado-saldo-final":"gtm","/artigos/99food-repasse-descontos-restaurante":"gtm","/artigos/emprestimo-quitado-vendas-maquininha-presas":"gtm","/artigos/antecipacao-cartao-banco-reteve-dinheiro":"gtm","/artigos/maquininha-vendas-futuras-repasse-atual":"gtm","/artigos/maquininha-contestacao-trava-prazo-resposta":"gtm","/artigos/maquininha-garantia-excesso-conferencia-mensal":"gtm","/artigos/demora-liberacao-vendas-custo-credito":"gtm","/artigos/limite-credito-garantia-vendas-cartao":"gtm","/artigos/conta-pj-encerrada-boletos-a-vencer":"gtm","/artigos/conta-pj-encerrada-parcela-debito-automatico":"gtm","/artigos/conta-pj-encerrada-protesto-automatico-duplicatas":"gtm","/artigos/conta-pj-cliente-pagou-boleto-no-encerramento":"gtm","/artigos/encerramento-conta-pj-cheques-sustados":"gtm","/artigos/conta-pj-recebimentos-outras-lojas-encerramento":"gtm","/artigos/hotmart-saldo-retido-30-ou-180-dias":"gtm","/artigos/hotmart-documentos-solicitados-dia-saque":"gtm","/artigos/hotmart-ultimo-repasse-conta-bancaria-encerrada":"gtm","/artigos/hotmart-sem-acesso-extrato-ultimo-repasse":"gtm","/artigos/hotmart-venda-antecipada-aluno-contestou":"gtm","/artigos/hotmart-encerramento-saldo-abaixo-minimo":"gtm","/artigos/amazon-duas-transferencias-banco-nao-localizou":"gtm","/artigos/amazon-pedidos-mesmo-valor-identificar-repasse":"gtm","/artigos/amazon-quitacao-antes-reenvio-repasse":"gtm","/artigos/amazon-repasse-devolvido-diferenca-conta-nova":"gtm","/artigos/amazon-repasse-maior-venda-pendente":"gtm","/artigos/amazon-venda-ausente-relatorio-importado":"gtm","/artigos/99food-faltou-pix-repasse-restaurante":"gtm","/artigos/99food-reembolso-cliente-desconto-restaurante":"gtm","/artigos/99food-frete-gratis-duas-cobrancas":"gtm","/artigos/99food-multa-reclamacao-pedido-reaberto":"gtm","/artigos/99food-pagamento-entrega-repasse":"gtm","/artigos/99food-promocao-frete-desconto-repasse":"gtm","/artigos/99food-ultimo-repasse-apos-saida":"gtm","/artigos/amazon-fba-estoque-transferido-loja-suspensa":"gtm","/artigos/amazon-fba-saldo-negativo-retirada-estoque":"gtm","/artigos/amazon-fba-remocao-sem-protocolo":"gtm","/artigos/amazon-fba-duas-tarifas-armazenagem":"gtm","/artigos/amazon-fba-reembolso-valor-menor-nota":"gtm","/artigos/amazon-fba-retirada-antes-365-dias-tarifa":"gtm","/artigos/compra-ponto-comercial-troca-inquilino-sublocacao":"gtm","/artigos/loja-alugada-renovacao-obras-entrega-das-chaves":"gtm","/artigos/campinas-loja-alvara-renovacao-fiscalizacao":"gtm","/artigos/campinas-horario-especial-comercio-bares-restaurantes":"gtm","/artigos/venda-loja-aluguel-fiadores-antigos":"gtm","/artigos/notificacao-cessao-locacao-prazo-locador":"gtm","/artigos/shopping-taxa-troca-socios-loja":"gtm","/artigos/venda-loja-chamamento-processo-aluguel":"gtm","/artigos/despejo-inquilino-direitos-sublocatario":"gtm","/artigos/renovacao-aluguel-loja-tempo-antigo-inquilino":"gtm","/artigos/renovatoria-loja-prazo-reforma-cinco-anos":"gtm","/artigos/deposito-loja-contratos-aluguel-devolucao":"gtm","/artigos/renovatoria-loja-cobrir-proposta-terceiro":"gtm","/artigos/diferenca-aluguel-provisorio-renovatoria-loja":"gtm","/artigos/renovatoria-negada-despejo-loja-prazo":"gtm","/artigos/shopping-obra-urgente-fora-orcamento-notas":"gtm","/artigos/sublocacao-total-preferencia-compra-loja":"gtm","/artigos/locador-desistiu-venda-imovel-aceite-inquilino":"gtm","/artigos/sublocacao-parcial-responsabilidade-aluguel-atrasado":"gtm","/artigos/campinas-renovacao-alvara-funcionamento-aguardando":"gtm","/artigos/alvara-negado-aluguel-notificacao-entrega-chaves":"gtm","/artigos/academia-obras-confissao-divida-aluguel":"gtm","/artigos/academia-alvara-renuncia-benfeitorias-construcao":"gtm","/artigos/fiador-loja-recusa-chaves-imobiliaria-vistoria":"gtm","/artigos/campinas-fiscalizacao-loja-antigo-dono":"gtm","/artigos/campinas-consultorio-apartamento-convencao-condominio":"gtm","/artigos/campinas-transportadora-escritorio-devolucoes-estoque":"gtm","/artigos/campinas-cli-automatico-taxa-licenciamento":"gtm","/artigos/campinas-bar-musica-ao-vivo-predio-residencial":"gtm","/artigos/campinas-horario-especial-loja-varias-atividades":"gtm","/artigos/campinas-restaurante-ultima-hora-encerramento-pedidos":"gtm","/artigos/campinas-cafeteria-hospital-horario-especial":"gtm","/artigos/campinas-horario-especial-processo-suspenso-cassacao":"gtm","/artigos/campinas-anistia-multa-bombeiros-loja-lacrada":"gtm","/artigos/campinas-prazo-bombeiros-licenca-provisoria":"gtm","/artigos/campinas-fiscalizacao-encerramento-imediato-avcb":"gtm","/artigos/campinas-vagas-loja-academia-mesmo-predio":"gtm","/artigos/campinas-produtos-recuo-loja-exposicao":"gtm","/artigos/abrir-loja-campinas":"gtm","/artigos/sinal-compra-ponto-comercial-contrato-locacao":"gtm","/artigos/zoneamento-campinas-endereco-amarelo-oficina":"gtm","/artigos/campinas-baixo-risco-abrir-sem-habite-se":"gtm","/artigos/alvara-campinas-habite-se-residencial-ampliacao":"gtm","/artigos/alvara-loja-campinas-vagas-estacionamento":"gtm","/artigos/alvara-campinas-pendente-interacao-orgao":"gtm","/artigos/alvara-locacao-comercial-regularizacao-predio":"gtm","/artigos/magalu-coleta-recusada-reembolso-frete-repasse":"gtm","/artigos/sympla-evento-realizado-repasse-retido-produtor":"gtm","/artigos/dois-bancos-agenda-recebiveis-qual-contrato-recebeu-vendas":"gtm","/artigos/compra-apartamento-aditivo-obra-aprovado-antes-das-chaves":"gtm","/artigos/amazon-loja-reativada-repasse-vendas-nao-caiu":"gtm","/artigos/maquininha-reserva-financeira-stone-cielo-rede-getnet":"gtm","/artigos/condominio-taxa-extra-obra-aprovada-antes-compra-chaves":"gtm","/artigos/amazon-fba-conta-desativada-retirar-estoque":"gtm","/artigos/mercado-livre-devolucao-produto-diferente-reembolso":"gtm","/artigos/ex-socio-stone-troca-titularidade-conta-repasse-cnpj":"gtm","/dinheiro-retido":"gtm","/leilao-de-imovel":"gtm","/compra-imovel-na-planta":"gtm","/distrato-de-imovel":"gtm","/alimentos":"gtm","/artigos/anuncio-removido-denuncia-marca-marketplace":"gtm","/artigos/banco-cobrando-avalista-documentos":"gtm","/artigos/bem-depois-inventario-sobrepartilha":"gtm","/artigos/citacao-execucao-banco-prazos":"gtm","/artigos/confissao-divida-bancaria-antes-assinar":"gtm","/artigos/construcao-nao-averbada-venda-imovel":"gtm","/artigos/conta-empresa-bloqueada-sisbajud":"gtm","/artigos/conta-vendedor-invadida-provas-comunicacoes":"gtm","/artigos/contrato-de-gaveta-regularizacao":"gtm","/artigos/custos-inventario-sao-paulo":"gtm","/artigos/divida-empresa-patrimonio-socio-cobranca":"gtm","/artigos/dividas-falecido-heranca-documentos":"gtm","/artigos/divorcio-antes-partilha-bens":"gtm","/artigos/divorcio-imovel-financiado-partilha":"gtm","/artigos/documentos-para-abrir-inventario":"gtm","/artigos/empresa-certidao-negativa-impedimento":"gtm","/artigos/escopo-retrabalho-contrato-servicos":"gtm","/artigos/execucao-fiscal-prazos-garantia-prescricao":"gtm","/artigos/herdei-imovel-sem-escritura-inventario":"gtm","/artigos/herdeiro-nao-participa-inventario-documentos":"gtm","/artigos/herdeiros-cidades-diferentes-inventario":"gtm","/artigos":"none","/artigos/instagram-whatsapp-business-suspenso-empresa":"gtm","/artigos/inventario-atrasado-sao-paulo":"gtm","/artigos/inventario-cartorio-herdeiro-menor-campinas":"gtm","/artigos/marca-oposicao-inpi-manifestacao":"gtm","/artigos/matricula-escritura-iptu-diferencas":"gtm","/artigos/mercadoria-falsificada-notas-origem-marketplace":"gtm","/artigos/multa-saida-antecipada-contrato-servicos":"gtm","/artigos/pensao-filho-18-anos-exoneracao":"gtm","/artigos/questionario-lgpd-cliente-fornecedor":"gtm","/artigos/renovacao-automatica-contrato-prazo-aviso":"gtm","/artigos/saldo-retido-mercado-livre-shopee":"gtm","/artigos/separacao-fato-despesas-imovel-registros":"gtm","/artigos/transacao-pgfn-2026-descontos-parcelas":"gtm","/artigos/usucapiao-adjudicacao-compulsoria-documentos":"gtm","/artigos/vendedor-faleceu-sem-escritura-campinas":"gtm","/assessoria":"ga4","/bloqueio-conta-pessoal":"none","/bloqueio-judicial":"gtm","/contato":"gtm","/divida-ativa":"gtm","/divorcio":"gtm","/execucao":"gtm","/imoveis":"gtm","/":"gtm","/inventario":"gtm","/lgpd":"none","/lgpd-empresas":"ga4","/marcas":"gtm","/marketplace":"gtm","/politica-de-privacidade":"none","/rodrigo-moura-silva":"gtm","/artigos/bem-terceiro-penhorado-divida-empresa":"gtm","/artigos/execucao-imovel-oferecido-garantia":"gtm","/artigos/capag-pgfn-documentos-revisao":"gtm","/artigos/acordo-tributario-risco-rescisao":"gtm","/artigos/mesma-divida-cobrancas-diferentes":"gtm","/artigos/empresa-encerrada-continua-cobranca":"gtm","/artigos/pagamento-condicionado-aceite-cliente":"gtm","/artigos/limitacao-responsabilidade-indenizacao-contrato":"gtm","/artigos/notificacao-uso-marca-documentos":"gtm","/artigos/trocar-nome-logotipo-conferir-marca":"gtm","/whatsapp-banido":"gtm","/whatsapp-business-banido":"gtm","/artigos/google-merchant-center-suspenso-declaracoes-falsas":"gtm","/artigos/parcelamento-fiscal-conta-empresa-bloqueada":"gtm","/artigos/venda-imovel-financiado-saldo-vendedor":"gtm","/artigos/acao-renovatoria-aluguel-comercial-prazo-ponto":"gtm","/artigos/acordo-de-socios-clausulas-essenciais-pme":"gtm","/artigos/administrador-facebook-faleceu-pagina-empresa":"gtm","/artigos/advogado-recuperacao-ativos-digitais-empresa":"gtm","/artigos/agencia-entregar-arquivos-editaveis-cliente":"gtm","/artigos/agencia-nao-devolve-acesso-portfolio-meta":"gtm","/artigos/aluguel-atrasado-inquilino-sumiu-imovel-fechado":"gtm","/artigos/aluguel-pessoa-fisica-ibs-cbs-reforma-tributaria":"gtm","/artigos/amazon-seller-conta-relacionada-desconhecida":"gtm","/artigos/amazon-seller-nota-fiscal-recusada-autenticidade-asin":"gtm","/artigos/analise-juridica-cof-contrato-franquia-antes-assinar":"gtm","/artigos/apartamento-alugado-vendido-sem-aviso-preferencia-inquilino":"gtm","/artigos/aplicativo-entregue-sem-codigo-fonte-repositorio":"gtm","/artigos/apple-developer-account-holder-saiu-empresa":"gtm","/artigos/assessoria-juridica-mensal-pme-quando-vale-a-pena":"gtm","/artigos/aws-conta-raiz-ex-funcionario-prestador-acesso":"gtm","/artigos/bem-de-familia-moradia-depois-da-penhora-stj":"gtm","/artigos/cancelamento-erp-saas-backup-incompleto-exportacao":"gtm","/artigos/cancelar-antecipacao-automatica-maquininha-recebiveis":"gtm","/artigos/cancelar-opcao-simples-ibs-cbs-2027-contrato":"gtm","/artigos/caucao-aluguel-desconto-pintura":"gtm","/artigos/certidao-municipal-cnpj-positiva-campinas":"gtm","/artigos/chargeback-produto-entregue-lojista":"gtm","/artigos/cheque-devolvido-dois-anos-cobrar-emitente":"gtm","/artigos/clausula-lgpd-contrato-fornecedor-pme-o-que-ter":"gtm","/artigos/cliente-nao-paga-nao-retira-carro-oficina":"gtm","/artigos/cliente-pj-nao-pagou-notificacao-protesto-execucao":"gtm","/artigos/cloudflare-registro-br-dns-acesso-agencia":"gtm","/artigos/como-nao-cair-em-golpe-compra-imovel":"gtm","/artigos/compra-clinica-odontologica-tratamentos-pagos-gestao-anterior":"gtm","/artigos/compra-quotas-marca-inpi-cpf-socio":"gtm","/artigos/compra-venda-empresa-pme-trespasse-passivos-contrato":"gtm","/artigos/comprar-empresa-transferencia-ativos-digitais":"gtm","/artigos/condominio-atrasado-antigo-dono-comprador-reembolso":"gtm","/artigos/confissao-de-divida-b2b-garantias-parcelamento-cliente":"gtm","/artigos/conta-anuncios-restrita-vs-instagram-desativado-meta":"gtm","/artigos/conta-bloqueada-40-salarios-minimos-impenhoravel-tema-1285":"gtm","/artigos/conta-bloqueada-recesso-tjsp-sisbajud":"gtm","/artigos/conta-mercado-livre-suspensa-inabilitada-o-que-fazer":"gtm","/artigos/contrato-software-saas-ia-clausulas-risco-empresas":"gtm","/artigos/dentista-saiu-clinica-baixa-responsavel-tecnico-crosp":"gtm","/artigos/desenvolvedor-pj-cliente-consultoria-contratacao-direta":"gtm","/artigos/devolucao-imovel-comercial-multa-rescisoria-vistoria":"gtm","/artigos/distrato-imovel-na-planta-quanto-construtora-pode-reter":"gtm","/artigos/distribuidor-fornecedor-vende-mais-barato-meu-cliente":"gtm","/artigos/dividas-do-mei-depois-do-desenquadramento":"gtm","/artigos/divorcio-cartorio-com-filho-menor-resolucao-cnj-571":"gtm","/artigos/divorcio-estrangeiro-averbacao-cartorio-stj":"gtm","/artigos/divorcio-videoconferencia-e-notariado-exterior":"gtm","/artigos/doacao-imovel-reserva-usufruto-itcmd-sp":"gtm","/artigos/dominio-registrado-cpf-agencia-prestador":"gtm","/artigos/empreiteiro-cliente-mandou-parar-obra-servicos-extras":"gtm","/artigos/escola-desistencia-antes-aulas-devolver-matricula-campinas":"gtm","/artigos/escola-rematricula-bloqueada-acordo-mensalidades-em-dia":"gtm","/artigos/estadia-caminhao-descarga-agendada-prova-chegada":"gtm","/artigos/ex-funcionario-unico-administrador-pagina-facebook":"gtm","/artigos/excluida-simples-nacional-2027-dividas-o-que-fazer":"gtm","/artigos/exclusao-socio-justa-causa-sociedade-limitada":"gtm","/artigos/execucao-capital-de-giro-bloqueio-recebiveis-empresa":"gtm","/artigos/execucao-fiscal-baixo-valor-extincao-resolucao-cnj-547":"gtm","/artigos/falso-aluguel-temporada-pix-reserva":"gtm","/artigos/fazenda-vendida-arrendamento-verbal-retirar-gado":"gtm","/artigos/ferias-escolares-guarda-compartilhada-acordo-whatsapp":"gtm","/artigos/franquia-preferencia-segunda-unidade-cidade":"gtm","/artigos/github-socio-bloqueou-repositorio-startup":"gtm","/artigos/glosa-convenio-portal-recurso-fora-do-ar":"gtm","/artigos/golpe-recuperacao-conta-instagram-pagamento":"gtm","/artigos/google-ads-verificacao-operacoes-comerciais-agencia":"gtm","/artigos/google-play-console-conta-encerrada-por-associacao":"gtm","/artigos/google-play-verificacao-empresa-aplicativos-removidos":"gtm","/artigos/heranca-bitcoin-corretora-carteira-autocustodia":"gtm","/artigos/holding-familiar-ou-doacao-com-usufruto-itcmd-sp":"gtm","/artigos/holding-imobiliaria-aluguel-reforma-tributaria-2027":"gtm","/artigos/imobiliaria-recusa-chaves-vistoria-aluguel":"gtm","/artigos/imovel-arrematado-leilao-ocupado-prazo-desocupacao":"gtm","/artigos/imovel-familia-hipoteca-divida-empresa":"gtm","/artigos/imovel-penhora-indisponibilidade-campinas":"gtm","/artigos/instagram-decisao-judicial-conta-ainda-bloqueada":"gtm","/artigos/instagram-desativado-posso-processar-a-meta":"gtm","/artigos/instagram-invadido-meta-nao-responde":"gtm","/artigos/instagram-preso-portfolio-empresarial-restrito-meta":"gtm","/artigos/instagram-travado-verificacao-duas-etapas-selfie":"gtm","/artigos/instagram-vinculado-portfolio-desconhecido":"gtm","/artigos/inventario-declaracao-apuracao-haveres-quotas-socio-falecido":"gtm","/artigos/inventario-sem-pagar-itcmd-sp-resolucao-695":"gtm","/artigos/iptu-parcelado-venda-imovel-heranca-campinas":"gtm","/artigos/isencao-imposto-renda-doenca-grave":"gtm","/artigos/lgpd-excluir-cadastro-cliente-cpf-nota-fiscal":"gtm","/artigos/licitacao-me-epp-certidao-fiscal-prazo":"gtm","/artigos/linkedin-pagina-empresa-sem-superadministrador":"gtm","/artigos/loja-terrea-entrada-independente-rateio-condominio-elevador":"gtm","/artigos/medico-pj-clinica-atraso-repasse-convenio":"gtm","/artigos/mercado-livre-contas-vinculadas-migracao-erp":"gtm","/artigos/mercado-livre-full-descarte-estoque-inscricao-estadual-suspensa":"gtm","/artigos/mercado-livre-suspensao-integracao-bling":"gtm","/artigos/meta-recurso-negado-suporte-encerrou-chamado":"gtm","/artigos/microsoft-365-google-workspace-sem-administrador":"gtm","/artigos/obra-condominio-fechar-sala-comercial-abatimento-aluguel":"gtm","/artigos/openai-api-organizacao-sem-proprietario":"gtm","/artigos/oposicao-marca-inpi-uso-indevido-google-ads-instagram":"gtm","/artigos/paguei-fornecedor-antes-aviso-cessao-credito":"gtm","/artigos/paguei-fornecedor-protesto-sem-carta-anuencia":"gtm","/artigos/parceria-agricola-divisao-soja-adiantamento-sacas":"gtm","/artigos/pensao-material-escolar-reembolso-ferias":"gtm","/artigos/perdao-mei-parcelamento-das-2027":"gtm","/artigos/perfil-empresa-google-antigo-dono-sem-acesso":"gtm","/artigos/perfil-empresa-google-suspenso-mudanca-endereco":"gtm","/artigos/pgfn-aderir-edital-ou-contestar-prescricao":"gtm","/artigos/pix-contestado-med-loja-pagador-diferente":"gtm","/artigos/portfolio-meta-invadido-administradores-removidos":"gtm","/artigos/portfolio-meta-sem-administrador-quem-aprova-acesso":"gtm","/artigos/primeira-parcela-transacao-pgfn-regularize":"gtm","/artigos/procuracao-exterior-vender-imovel-brasil":"gtm","/artigos/pronampe-primeira-parcela-renegociar-antes-atraso":"gtm","/artigos/protesto-pgfn-continua-apos-parcelamento":"gtm","/artigos/provar-titularidade-conta-comercial-redes-sociais":"gtm","/artigos/recuperar-acesso-administrador-pagina-facebook":"gtm","/artigos/recuperar-acesso-ativos-digitais-empresa":"gtm","/artigos/reforma-abandonada-outra-equipe-custo-conclusao":"gtm","/artigos/reforma-tributaria-cbs-ibs-clausulas-contratos-empresas":"gtm","/artigos/repasse-franquia-minimercado-condominio-retirada":"gtm","/artigos/repasse-ifood-troca-conta-bancaria-nao-caiu":"gtm","/artigos/representante-comercial-desconto-comissao-cliente-inadimplente":"gtm","/artigos/retirada-socio-apuracao-haveres-contrato-social":"gtm","/artigos/retirada-socio-notificacao-junta-comercial":"gtm","/artigos/shopify-loja-indisponivel-pedidos-pendentes":"gtm","/artigos/simples-indeferido-iss-parcelado-campinas":"gtm","/artigos/socio-saiu-empresa-controle-instagram":"gtm","/artigos/socio-sem-acesso-extratos-aprovacao-contas":"gtm","/artigos/socio-unico-faleceu-procuracao-digital-administrador-ltda":"gtm","/artigos/software-reutilizar-funcionalidade-paga-por-cliente":"gtm","/artigos/stripe-paypal-conta-encerrada-reserva-saldo":"gtm","/artigos/terreno-de-marinha-foro-laudemio-compra-imovel":"gtm","/artigos/tiktok-shop-saldo-retido-repasses-pedidos":"gtm","/artigos/tiktok-shop-violacao-marca-produto-original":"gtm","/artigos/transacao-pequeno-valor-pgfn-edital-6-2026":"gtm","/artigos/transferir-app-store-connect-agencia-empresa":"gtm","/artigos/transportadora-carga-retida-pendencia-financeira-outro-frete":"gtm","/artigos/vender-imovel-heranca-antes-terminar-inventario":"gtm","/artigos/viagem-internacional-filho-autorizacao-outro-genitor":"gtm","/artigos/video-tiktok-shop-anuncio-facebook-autorizacao":"gtm","/artigos/viuva-outro-imovel-herdeiros-cobrar-aluguel":"gtm","/artigos/whatsapp-banido-restricao-temporaria-ou-banimento":"gtm","/artigos/whatsapp-business-api-modelo-pausado-conta-restrita":"gtm","/artigos/whatsapp-business-banido-provas-tutela-urgencia":"gtm","/artigos/youtube-canal-invadido-encerrado-live-criptomoedas":"gtm","/artigos/youtube-desmonetizado-conteudo-reutilizado-licenca":"gtm","/en/brazil-lawyer-meta-business-portfolio":"gtm","/en/brazil-marketplace-seller-suspension":"gtm","/en/brazil-software-source-code-handover":"gtm","/en/foreign-divorce-brazil-marriage-record":"gtm","/en/sell-property-in-brazil-power-of-attorney":"gtm","/es/abogado-brasil-portafolio-comercial-meta":"gtm","/es/estafa-alquiler-temporada-brasil-pix":"gtm","/es/registrar-divorcio-extranjero-en-brasil":"gtm","/instagram-suspenso":"origin","/artigos/conta-pj-encerrada-saldo-nao-chegou":"gtm","/artigos/repasse-maquininha-outro-banco-contrato-desconhecido":"gtm","/artigos/numero-reciclado-whatsapp-business-sms-cadastro":"gtm","/artigos/ifood-entrega-propria-pedido-cancelado-sem-contestacao":"gtm","/artigos/mei-baixado-saque-saldo-vendas-plataforma-cpf":"gtm","/artigos/baixei-mei-saldo-banco-sem-outra-conta-pj":"gtm","/artigos/credito-depois-distrato-ltda-quem-recebe":"gtm","/artigos/vendi-restaurante-repasse-vendas-antigas":"gtm","/artigos/inventario-extrato-banco-vendas-online-antes-partilha":"gtm","/artigos/conta-conjunta-falecimento-metade-saldo-inventario":"gtm","/artigos/vendedor-faleceu-imovel-parcelas-a-quem-pagar":"gtm","/artigos/banco-bloqueou-conta-pj-folha-pagamento-72-horas":"gtm","/artigos/socio-faleceu-banco-aprovacao-acesso-conta-pj":"gtm","/artigos/lucros-aprovados-antes-morte-socio-desconto-haveres":"gtm","/artigos/banco-usou-limite-conta-pj-parcela-capital-giro":"gtm","/artigos/pronampe-fgo-honrou-acordo-quitacao-aval":"gtm","/artigos/paguei-divida-empresa-cobrar-outro-avalista":"gtm","/artigos/shopee-antecipacao-venda-cartao-emprestimo-garantia":"gtm","/artigos/avalista-banco-recebeu-vendas-maquininha-abatimento-divida":"gtm","/artigos/mercado-livre-coleta-pacote-fora-romaneio-atraso":"gtm","/artigos/sindico-aditivo-obra-acima-orcamento-assembleia-campinas":"gtm","/artigos/pagbank-saldo-bloqueado-venda-maquininha-ou-transferencia":"gtm","/artigos/marketplace-saldo-negativo-desconto-vendas-seguintes":"gtm","/artigos/pix-cnpj-marcacao-suspeita-fraude-pedido-revisao":"gtm","/artigos/ex-socio-aval-renegociacao-banco-aditivo-sem-assinatura":"gtm","/artigos/assembleia-condominio-assuntos-gerais-obra-taxa-extra-campinas":"gtm","/artigos/mercado-pago-saldo-bloqueado-reembolso-desconto-duplo":"gtm","/artigos/empresa-quitou-emprestimo-baixa-alienacao-fiduciaria-imovel":"gtm","/artigos/sindico-conserto-urgente-elevador-assembleia-campinas":"gtm","/artigos/renegociar-capital-giro-parcela-menor-novo-aval-socio":"gtm","/artigos/busca-apreensao-caminhao-empresa-cinco-dias":"gtm","/artigos/tarifa-quitacao-antecipada-capital-giro-me-epp":"gtm","/artigos/divida-paga-scr-registrato-credito-empresa":"gtm","/artigos/seguro-prestamista-renegociacao-divida-empresa":"gtm","/artigos/banco-exigiu-consorcio-renegociar-capital-giro-empresa":"gtm","/artigos/maquininha-garantia-excesso-recebiveis-apos-amortizacao":"gtm"};
  function normalize(path) { var value = path.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/'; return value === '/assessoria.html' ? '/assessoria' : value; }
  var route = normalize(location.pathname);
  if (!Object.prototype.hasOwnProperty.call(ROUTES, route)) return;
  if (window.RumosJourneyConsent && window.RumosJourneyConsent.version === 1 && window.RumosJourneyConsent.scope === 'public-site-2026-11-01' && window.RumosJourneyConsent.policy === '2026-11-01-site-v1' && window.RumosJourneyConsent.interfaceVersion === 'discreto-1.1') return;
  var KEY = 'rumos_site_privacy_v1', VERSION = 1, POLICY = '2026-11-01-site-v1';
  var SCOPE = 'public-site-2026-11-01', JOURNEY_KEY = 'rumos_journey_privacy_v2', PREVIOUS_KEY = 'rumos_journey_privacy_v1', LEGACY_KEY = 'rumos_bloqueio_privacy_v3', ORIGINAL_KEY = 'rumos_privacy_v1';
  var PREVIOUS_ROUTES = {"/":"gtm","/artigos/conta-empresa-bloqueada-sisbajud":"gtm","/bloqueio-conta-pessoal":"none","/bloqueio-judicial":"gtm","/divida-ativa":"gtm","/divorcio":"gtm","/execucao":"gtm","/imoveis":"gtm","/inventario":"gtm","/lgpd":"none","/marketplace":"gtm","/politica-de-privacidade":"none"};
  var previousScope = Object.prototype.hasOwnProperty.call(PREVIOUS_ROUTES, route);
  var elevenScope = previousScope && route !== '/inventario';
  var originalScope = route === '/bloqueio-judicial' || route === '/bloqueio-conta-pessoal';
  var MAX_AGE = 180 * 86400000;
  var node = document.currentScript;
  var mode = node ? node.getAttribute('data-measurement') : null;
  var offConfigured = !!(node && node.getAttribute('data-collection') === 'off');
  // Denial-only safety switch: it can never enable collection or grant consent.
  var offQuery = new URL(location.href).searchParams.getAll('rumos_measurement').indexOf('off') !== -1;
  var off = offConfigured || offQuery;
  var conflict = !!window.RumosSiteConsent || !!window.RumosJourneyConsent || !!window.RumosConsent || !!window.RumosBloqueioConsent || !!window.google_tag_manager ||
    !!document.querySelector('script[src*="/consent.v1.js"], script[src*="/consent.v2.js"], script[src*="/rumos-bloqueio-consent.v3.js"], script[src*="/rumos-jornada-consent.v1.js"], script[src*="/rumos-jornada-consent.v2.js"], script[src*="googletagmanager.com/gtm.js"], script[src*="googletagmanager.com/gtag/js"]');
  var blocked = conflict || mode !== ROUTES[route] && !(off && mode === 'none');
  var production = /^(www\.)?rumosadv\.com\.br$/.test(location.hostname);
  // Sem escolha registrada, mede por padrão (decisão do titular; ver cabeçalho).
  var DEFAULT_CHOICE = Object.freeze({ version: VERSION, scope: SCOPE, policy: POLICY, analytics: true, marketing: true, at: Date.now(), byDefault: true });
  // ROUTES acima limita o escopo a páginas publicadas e declaradas na seção 8.1.
  var articleRoute = /^\/(artigos|en|es)\/[^/]+$/.test(route) && ROUTES[route] === 'gtm';
  var articleService = articleRoute && node && node.getAttribute('data-article-service');
  var originOnly = ROUTES[route] === 'origin';
  function choiceForRoute() {
    if (!articleRoute && !originOnly) return readChoice() || DEFAULT_CHOICE;
    try {
      // Consultar diretamente para distinguir ausência de falha na leitura.
      var current = validRecord(localStorage.getItem(KEY), VERSION, SCOPE, POLICY);
      if (current) return recentDenials(current);
      // Uma permissão antiga não amplia o escopo. Toda recusa válida o restringe.
      var restricted = recentDenials(Object.assign({}, DEFAULT_CHOICE, { at: -1 }));
      if (!restricted.restrictedByPriorDenial) return DEFAULT_CHOICE;
      return Object.assign({}, DEFAULT_CHOICE, {
        analytics: restricted.analytics, marketing: restricted.marketing, restrictedByPriorDenial: true
      });
    } catch (e) { return null; }
  }
  var choice = choiceForRoute(), loaded = false, offLinksInstalled = false, banner, preferences, returnFocus, errorBox, settings;
  var authorizedAtStart = !blocked && !off && (mode === 'gtm' && !!(choice && (choice.analytics || choice.marketing)) || mode === 'ga4' && !!(choice && choice.analytics));
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Denial precedes every measurement command, even with a saved explicit choice.
  window.gtag('consent', 'default', consent(false, false));
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'url_passthrough', false);
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };

  function consent(a, m) {
    return { analytics_storage: a ? 'granted' : 'denied', ad_storage: m ? 'granted' : 'denied', ad_user_data: m ? 'granted' : 'denied', ad_personalization: m ? 'granted' : 'denied', functionality_storage: 'granted', security_storage: 'granted', personalization_storage: 'denied' };
  }
  function validRecord(raw, version, scope, policy) {
    try {
      var p = JSON.parse(raw);
      if (p && p.version === version && p.scope === scope && p.policy === policy &&
          ['accept', 'reject', 'save'].indexOf(p.action) !== -1 &&
          typeof p.analytics === 'boolean' && typeof p.marketing === 'boolean' &&
          (p.action !== 'accept' || p.analytics && p.marketing) &&
          (p.action !== 'reject' || !p.analytics && !p.marketing) &&
          Number.isFinite(p.at) && p.at <= Date.now() && Date.now() - p.at < MAX_AGE) return p;
    } catch (e) { /* Invalid format grants nothing. */ }
    return null;
  }
  function readNewChoice() {
    try { return validRecord(localStorage.getItem(KEY), VERSION, SCOPE, POLICY); }
    catch (e) { return null; }
  }
  function originalPreference() {
    // Storage access failure must propagate to readChoice's fail-closed guard;
    // malformed JSON is merely an invalid, unusable record.
    var raw = localStorage.getItem(ORIGINAL_KEY);
    try {
      var p = JSON.parse(raw);
      if (p && p.version === 1 && typeof p.analytics === 'boolean' && typeof p.marketing === 'boolean' &&
          Number.isFinite(p.at) && p.at <= Date.now() && Date.now() - p.at < MAX_AGE) return p;
    } catch (e) { /* Never accept original-key grants; only its denials may restrict. */ }
    return null;
  }
  function olderPreference(key, version, scope, policy) {
    return validRecord(localStorage.getItem(key), version, scope, policy);
  }
  function recentDenials(item) {
    // A later refusal in an older preference UI may restrict, never expand,
    // the current scope. Keep original timestamps and records unchanged.
    var result = item;
    var older = [olderPreference(JOURNEY_KEY, 2, 'bloqueio-direct-inventario-v2', '2026-11-01-jornada-v2'), olderPreference(PREVIOUS_KEY, 1, 'bloqueio-direct-v1', '2026-11-01-jornada-v1'), olderPreference(LEGACY_KEY, 3, 'bloqueio', '2026-11-01'), originalPreference()];
    older.forEach(function (p) {
      if (!p || p.at <= item.at) return;
      var a = result.analytics && p.analytics, m = result.marketing && p.marketing;
      if (a === result.analytics && m === result.marketing) return;
      result = Object.assign({}, result, { analytics: a, marketing: m, restrictedByPriorDenial: true });
    });
    return result;
  }
  function readChoice() {
    try {
      var raw = localStorage.getItem(KEY);
      // Any new record, even invalid/expired, supersedes old grants.
      if (raw !== null) {
        var current = validRecord(raw, VERSION, SCOPE, POLICY);
        return current ? recentDenials(current) : null;
      }
      raw = localStorage.getItem(JOURNEY_KEY);
      if (raw !== null) {
        var journey = validRecord(raw, 2, 'bloqueio-direct-inventario-v2', '2026-11-01-jornada-v2');
        if (!journey) return null;
        return previousScope || !journey.analytics && !journey.marketing ? recentDenials(journey) : null;
      }
      raw = localStorage.getItem(PREVIOUS_KEY);
      if (raw !== null) {
        var previous = validRecord(raw, 1, 'bloqueio-direct-v1', '2026-11-01-jornada-v1');
        if (!previous) return null;
        // Existing eleven-route grants remain eleven-route grants. A full
        // refusal can safely remain denied in Inventory without granting more.
        return elevenScope || !previous.analytics && !previous.marketing ? recentDenials(previous) : null;
      }
      var legacy = olderPreference(LEGACY_KEY, 3, 'bloqueio', '2026-11-01');
      if (legacy && (originalScope || !legacy.analytics && !legacy.marketing)) return recentDenials(legacy);
      var denial = originalPreference();
      return denial && !denial.analytics && !denial.marketing ? denial : null;
    } catch (e) { /* Inaccessible storage grants nothing. */ }
    return null;
  }
  function permitted(item) { return !blocked && !off && item; }
  function discardQueuedInteractions() {
    window.dataLayer = window.dataLayer.filter(function (e) { return e && (e[0] === 'consent' || e[0] === 'set' || mode === 'ga4' && (e[0] === 'js' || e[0] === 'config' && e[1] === 'G-WT5T6CK5JC')); });
  }
  function apply(item) {
    var p = permitted(item), a = (mode === 'gtm' || mode === 'ga4') && !!(p && p.analytics), m = mode === 'gtm' && !!(p && p.marketing);
    window['ga-disable-G-SM1QE14GF3'] = !(mode === 'gtm' && a);
    window['ga-disable-G-WT5T6CK5JC'] = !(mode === 'ga4' && a);
    window.gtag('consent', 'update', consent(a, m));
    window.clarity('consentv2', { analytics_Storage: a ? 'granted' : 'denied', ad_Storage: m ? 'granted' : 'denied' });
    // Informational none routes may store a choice, but never load optional tags.
    document.documentElement.dataset.consentAnalytics = (originOnly ? p && p.analytics : a) ? 'granted' : 'denied';
    document.documentElement.dataset.consentMarketing = m ? 'granted' : 'denied';
    if (!m && typeof window.fbq === 'function') window.fbq('consent', 'revoke');
  }
  function loadTags() {
    if (loaded || blocked || off || !production || originOnly || mode === 'none' || !choice) return;
    if (mode === 'ga4' ? !choice.analytics : !(choice.analytics || choice.marketing)) return;
    var ga4 = 'https://www.googletagmanager.com/gtag/js?id=G-WT5T6CK5JC';
    if (mode === 'ga4') {
      var placeholders = document.querySelectorAll('script[data-rumos-analytics-src]');
      // Dedicated analytics pages retain their sole existing property. No arbitrary loader.
      if (placeholders.length !== 1 || placeholders[0].getAttribute('type') !== 'text/plain' || placeholders[0].getAttribute('data-rumos-analytics-src') !== ga4) {
        blocked = true; apply(null); errorBox.hidden = false;
        errorBox.textContent = 'A configuração de análise é incompatível. Os recursos opcionais permanecem bloqueados; o contato continua disponível.';
        return;
      }
    }
    loaded = true;
    // Keep initialization/configuration, never replay pre-consent interactions.
    if (!authorizedAtStart) discardQueuedInteractions();
    var script = document.createElement('script'); script.async = true;
    if (mode === 'ga4') {
      script.id = 'rumos-site-consented-ga4'; script.src = ga4;
    } else {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      script.id = 'rumos-site-consented-gtm'; script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NQTH2XWD';
    }
    document.head.appendChild(script);
  }
  function save(analytics, marketing, action) {
    var old = choice;
    var next = { version: VERSION, scope: SCOPE, policy: POLICY, action: action, at: Date.now(), analytics: analytics, marketing: marketing };
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      choice = readNewChoice();
      if (!choice || choice.at !== next.at || choice.analytics !== analytics || choice.marketing !== marketing) throw new Error('storage');
      // Apply only the effective permission, including any newer denial in
      // an older UI. A read failure must not authorize optional vendors.
      choice = readChoice();
      if (!choice || choice.at !== next.at || choice.analytics !== analytics || choice.marketing !== marketing) throw new Error('storage');
    } catch (e) {
      // Even a none route can pass a readable old grant to another route. A
      // failed write must deny the API and the whole allowlisted navigation,
      // regardless of whether this page ever loaded a vendor. Keep old records.
      choice = null; off = true; apply(null); preserveOffLinks();
      errorBox.hidden = false;
      errorBox.textContent = 'Não foi possível guardar sua escolha. Os recursos opcionais continuam bloqueados. Você pode navegar e entrar em contato normalmente.';
      var safe = new URL(location.href); safe.searchParams.set('rumos_measurement', 'off');
      location.replace(safe.href);
      return;
    }
    errorBox.hidden = true;
    // A fresh explicit choice may leave the failure fallback, but never the
    // deployment's independent emergency switch or an incompatible bootstrap.
    if (off && !offConfigured && !blocked) {
      apply(null);
      var resume = new URL(location.href); resume.searchParams.delete('rumos_measurement');
      location.replace(resume.href); return;
    }
    // Reload on either grant or revocation after loading: blocked GTM initialization tags
    // are not automatically replayed after a later grant. Do not synthesize conversions.
    if (loaded && old && (old.analytics !== analytics || old.marketing !== marketing)) {
      apply(null); location.reload(); return;
    }
    apply(choice); closeSettings();
    loadTags();
  }
  function closeSettings() {
    if (!banner) return;
    banner.hidden = true;
    if (settings) settings.setAttribute('aria-expanded', 'false');
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
  }
  function openSettings() {
    if (!banner) return;
    returnFocus = document.activeElement;
    banner.hidden = false; preferences.open = true;
    if (settings) settings.setAttribute('aria-expanded', 'true');
    document.getElementById('rumos-cookie-analytics').checked = !!(choice && choice.analytics);
    document.getElementById('rumos-cookie-marketing').checked = !!(choice && choice.marketing);
    document.getElementById('rumos-consent-title').focus();
    banner.scrollIntoView({ block: 'start', behavior: 'auto' });
  }
  function preserveOffLinks() {
    if (!off || offLinksInstalled) return;
    offLinksInstalled = true;
    function protect(link) {
      try {
        var raw = link.getAttribute('href');
        if (!raw || raw.charAt(0) === '#') return;
        var url = new URL(raw, location.href);
        var dest = normalize(url.pathname);
        if (url.origin !== location.origin || !Object.prototype.hasOwnProperty.call(ROUTES, dest)) return;
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'dclid', 'msclkid'].forEach(function (key) { url.searchParams.delete(key); });
        url.searchParams.set('rumos_measurement', 'off'); link.href = url.href;
      } catch (e) { /* Keep ordinary navigation if a URL cannot be parsed. */ }
    }
    document.querySelectorAll('a[href]').forEach(protect);
    document.addEventListener('click', function (e) { var link = e.target.closest('a[href]'); if (link) protect(link); });
  }
  function mount() {
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/assets/rumos-consent-discreto.v1.css?v=20261101'; document.head.appendChild(css);
    banner = document.createElement('section'); banner.id = 'rumos-consent';
    banner.setAttribute('aria-labelledby', 'rumos-consent-title');
    banner.innerHTML = '<div id="rumos-consent-header"><h2 id="rumos-consent-title" tabindex="-1">Sua privacidade, suas escolhas</h2><button type="button" id="rumos-cookie-close">Fechar preferências</button></div><div><p>Nas páginas públicas listadas na Política de Privacidade, usamos ferramentas de análise e publicidade. Você pode recusá-las aqui, e a recusa fica guardada neste navegador. Algumas páginas usam análise e publicidade; Assessoria e LGPD para empresas usam somente análise. Conta pessoal, o índice de artigos, LGPD e Política de Privacidade permanecem sem essas ferramentas. As quatro páginas operacionais de Marcas não fazem parte deste escopo. Você pode recusar e continuar navegando ou entrando em contato normalmente. <a href="/politica-de-privacidade/#consentimento-site">Política de Privacidade</a>.</p></div><div id="rumos-consent-actions"><button type="button" id="rumos-cookie-reject">Recusar opcionais</button><button type="button" id="rumos-cookie-accept">Aceitar todos</button></div><details id="rumos-consent-preferences"><summary>Gerenciar preferências</summary><p>Necessários: funcionamento, segurança e sua escolha. Sempre ativos.</p><label><input type="checkbox" id="rumos-cookie-analytics"> <span><strong>Análise de uso</strong> — Google Analytics e Microsoft Clarity nas páginas aplicáveis. Na página de Instagram suspenso, apenas o registro da origem do clique no WhatsApp pelo escritório, sem publicidade nessa página.</span></label><label><input type="checkbox" id="rumos-cookie-marketing"> <span><strong>Publicidade</strong> — Google Ads e Meta Pixel somente nas páginas da lista que usam o contêiner compartilhado.</span></label><p>A escolha permite levar parâmetros de origem entre estas páginas; identificadores publicitários exigem a finalidade Publicidade. Você pode alterar depois em “Preferências de privacidade”. Alterar finalidades já carregadas atualiza esta página. Cookies anteriores podem continuar armazenados; você pode apagá-los no navegador.</p><button type="button" id="rumos-cookie-save">Salvar minhas escolhas</button></details><p id="rumos-consent-error" role="alert" hidden></p>';
    if (choice && choice.policy !== POLICY) banner.innerHTML += '<p>Suas escolhas anteriores são preservadas nos escopos originais. Recusas continuam negadas; nenhum aceite é estendido automaticamente a novas páginas ou finalidades. Você pode atualizar sua escolha para as páginas listadas na Política de Privacidade.</p>';
    if (choice && choice.restrictedByPriorDenial) banner.innerHTML += '<p>Há uma recusa mais recente registrada em uma interface anterior. Ela permanece respeitada. Para atualizar suas preferências nesta jornada, confirme uma nova escolha.</p>';
    // O painel só abre quando a pessoa pede para ver as preferências.
    banner.hidden = true;
    var footer = document.querySelector('footer'); (footer || document.body).appendChild(banner);
    preferences = document.getElementById('rumos-consent-preferences');
    errorBox = document.getElementById('rumos-consent-error');
    if (blocked || off) {
      errorBox.hidden = false;
      errorBox.textContent = blocked ? 'Os recursos opcionais foram bloqueados por segurança devido a uma configuração incompatível. O contato continua disponível.' : offConfigured ? 'A medição está temporariamente desligada. O contato continua disponível.' : 'A medição está desligada nesta navegação até uma nova confirmação de preferências. Registros anteriores podem continuar no navegador. Para atualizar sua escolha, confirme as preferências quando o navegador permitir ou remova os dados deste site nas configurações do navegador. O contato continua disponível.';
    }
    document.getElementById('rumos-cookie-analytics').checked = !!(choice && choice.analytics);
    document.getElementById('rumos-cookie-marketing').checked = !!(choice && choice.marketing);
    document.getElementById('rumos-cookie-accept').addEventListener('click', function () { save(true, true, 'accept'); });
    document.getElementById('rumos-cookie-reject').addEventListener('click', function () { save(false, false, 'reject'); });
    document.getElementById('rumos-cookie-save').addEventListener('click', function () { save(document.getElementById('rumos-cookie-analytics').checked, document.getElementById('rumos-cookie-marketing').checked, 'save'); });
    document.getElementById('rumos-cookie-close').addEventListener('click', closeSettings);
    banner.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !banner.hidden) { e.preventDefault(); closeSettings(); } });
    settings = document.createElement('button'); settings.id = 'rumos-cookie-settings'; settings.type = 'button'; settings.textContent = 'Preferências de privacidade'; settings.setAttribute('aria-controls', 'rumos-consent'); settings.setAttribute('aria-expanded', 'false'); settings.addEventListener('click', openSettings);
    (footer || document.body).appendChild(settings);
    document.addEventListener('click', function (e) { if (e.target.closest('[data-open-cookie-settings]')) { e.preventDefault(); openSettings(); } });
    preserveOffLinks();
    if (articleService) {
      // A rota canônica define a página. Nunca copiar a URL, a mensagem ou parâmetros.
      var record = function (event, source) {
        if (!window.RumosSiteConsent.canMeasureArticle()) return;
        var item = { event: event, page: route.slice(route.lastIndexOf('/') + 1), service: articleService, content_type: 'article' };
        if (source) item.source = source;
        window.dataLayer.push(item);
      };
      record('article_view');
      document.querySelectorAll('a[data-wa-source]').forEach(function (link) {
        if (link.origin !== 'https://wa.me' || link.pathname !== '/5519989119770') return;
        link.addEventListener('click', function () { record('whatsapp_click', link.getAttribute('data-wa-source')); });
      });
    }
    loadTags();
  }
  window.RumosSiteConsent = window.RumosJourneyConsent = Object.freeze({
    version: VERSION, scope: SCOPE, policy: POLICY, interfaceVersion: 'discreto-1.1', get blocked() { return blocked; }, get collectionOff() { return off; }, open: openSettings,
    canMeasureArticle: function () {
      if (!articleRoute || !production || !permitted(choice) || !choice.analytics) return false;
      var current = choiceForRoute();
      return !!(current && current.analytics);
    },
    getChoice: function () {
      var p = permitted(choiceForRoute());
      return p ? Object.freeze({ analytics: p.analytics, marketing: p.marketing }) : null;
    }
  });
  // Also prevents a mistakenly appended legacy bootstrap from granting automatically.
  if (!window.RumosConsent) window.RumosConsent = window.RumosJourneyConsent;
  window.RumosBloqueioConsent = window.RumosJourneyConsent;
  // Entries queued before this bootstrap have no established permission here.
  if (authorizedAtStart) discardQueuedInteractions();
  apply(choice);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
  window.addEventListener('storage', function (e) {
    var original = null, originalReadFailed = false;
    if (e.key === ORIGINAL_KEY) {
      try { original = originalPreference(); } catch (error) { originalReadFailed = true; }
    }
    if (e.key === KEY || e.key === null) {
      var valid = e.key === KEY && readNewChoice();
      choice = null; off = true; apply(null); preserveOffLinks();
      if (valid) location.reload();
      else { var cleared = new URL(location.href); cleared.searchParams.set('rumos_measurement', 'off'); location.replace(cleared.href); }
    } else if (e.key === JOURNEY_KEY || e.key === PREVIOUS_KEY || e.key === LEGACY_KEY || originalReadFailed || original && (!original.analytics || !original.marketing)) {
      // Preserve denial across the reload when another, older UI changes.
      choice = null; off = true; apply(null); preserveOffLinks();
      var safe = new URL(location.href); safe.searchParams.set('rumos_measurement', 'off'); location.replace(safe.href);
    }
  });
}());

