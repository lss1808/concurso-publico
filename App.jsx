import { useState, useEffect, useRef } from "react";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`;

// ─── BANCO BASE (50 questões de alta qualidade) ───────────────────────────────
const QUESTOES_BASE = [
{id:1,banca:"CESPE",concurso:"inss",materia:"Língua Portuguesa",ano:2022,enunciado:"Assinale a alternativa em que a concordância verbal está CORRETA.",alternativas:["Houveram muitos candidatos inscritos no certame.","Fazem dois anos que o benefício foi concedido.","Existe muitas irregularidades no sistema.","Faz dois anos que o benefício foi concedido."],correta:3,explicacao_certa:"'Fazer' indicando tempo decorrido é verbo impessoal — não tem sujeito — e fica obrigatoriamente no singular: 'Faz dois anos'.",explicacoes_erradas:["'Haver' no sentido de existir é impessoal e fica no singular. Correto: 'Houve muitos candidatos'.","'Fazer' indicando tempo é impessoal e fica no singular. 'Fazem' (plural) está errado.","'Existir' concorda com o sujeito 'muitas irregularidades' (plural). Deveria ser 'Existem'.",null]},
{id:2,banca:"CESPE",concurso:"inss",materia:"Direito Constitucional",ano:2022,enunciado:"Segundo a CF/88, a seguridade social compreende:",alternativas:["Apenas a previdência social e a assistência social.","Um conjunto integrado de ações destinadas a assegurar saúde, previdência e assistência social.","Somente ações de saúde pública de responsabilidade da União.","A previdência social, financiada exclusivamente pelos trabalhadores."],correta:1,explicacao_certa:"Art. 194 CF/88: a seguridade social compreende um conjunto integrado de ações dos poderes públicos e da sociedade para assegurar saúde, previdência e assistência social.",explicacoes_erradas:["A seguridade social tem TRÊS pilares: saúde, previdência e assistência social — não apenas dois.",null,"A saúde é responsabilidade de todos os entes federativos, não só da União.","A previdência social é financiada por toda a sociedade, de forma direta e indireta (art. 195 CF)."]},
{id:3,banca:"CESPE",concurso:"inss",materia:"Direito Previdenciário",ano:2022,enunciado:"Sobre o Regime Geral de Previdência Social (RGPS), é CORRETO afirmar que:",alternativas:["A filiação ao RGPS é facultativa para todos os trabalhadores.","O empregado doméstico é segurado obrigatório do RGPS.","Apenas trabalhadores com carteira assinada são segurados obrigatórios.","Contribuintes individuais não podem se filiar ao RGPS."],correta:1,explicacao_certa:"O empregado doméstico é segurado obrigatório do RGPS (art. 11, II da Lei 8.213/91), com todos os direitos previdenciários assegurados.",explicacoes_erradas:["A filiação é OBRIGATÓRIA para os trabalhadores abrangidos pelo regime. Apenas algumas categorias têm filiação facultativa.",null,"Autônomos, contribuintes individuais, avulsos e segurados especiais também são segurados obrigatórios.","Contribuintes individuais (autônomos etc.) são expressamente segurados obrigatórios do RGPS (art. 11, V da Lei 8.213/91)."]},
{id:4,banca:"CESPE",concurso:"inss",materia:"Direito Previdenciário",ano:2021,enunciado:"O período de carência para aposentadoria por invalidez decorrente de acidente de qualquer natureza é:",alternativas:["12 contribuições mensais.","24 contribuições mensais.","Inexistente — independe de carência.","36 contribuições mensais."],correta:2,explicacao_certa:"Art. 26, II da Lei 8.213/91: a aposentadoria por invalidez decorrente de acidente de qualquer natureza ou causa independe de carência.",explicacoes_erradas:["12 contribuições é a carência geral quando NÃO decorre de acidente. Para acidente de qualquer natureza, a carência é zero.",null,"24 e 36 contribuições não correspondem ao caso. O acidente de qualquer natureza dispensa carência por expressa previsão legal.","Idem — 36 contribuições não é o número correto nem se aplica ao caso de acidente."]},
{id:5,banca:"CESPE",concurso:"inss",materia:"Informática",ano:2022,enunciado:"No contexto de segurança da informação, o phishing é uma técnica que:",alternativas:["Criptografa os arquivos do usuário e exige resgate financeiro.","Monitora as teclas digitadas pelo usuário sem seu conhecimento.","Engana o usuário para que forneça dados confidenciais por meio de mensagens falsas.","Explora vulnerabilidades em sistemas operacionais."],correta:2,explicacao_certa:"Phishing é engenharia social que usa e-mails, SMS ou sites falsos para enganar o usuário a fornecer dados confidenciais (senhas, CPF, dados bancários).",explicacoes_erradas:["Isso descreve o ransomware — malware que criptografa e exige resgate.","Isso descreve o keylogger — software que registra teclas digitadas.",null,"Isso descreve exploit — exploração de vulnerabilidades, técnica diferente do phishing."]},
{id:6,banca:"CESPE",concurso:"inss",materia:"Raciocínio Lógico",ano:2022,enunciado:"Se 'Todo servidor do INSS é dedicado' e 'Nenhum servidor dedicado é negligente', então:",alternativas:["Alguns servidores do INSS são negligentes.","Todo servidor do INSS é negligente.","Nenhum servidor do INSS é negligente.","Alguns servidores negligentes trabalham no INSS."],correta:2,explicacao_certa:"Por silogismo: Todo INSS → dedicado; Nenhum dedicado → negligente. Logo, nenhum INSS é negligente.",explicacoes_erradas:["Contradiz a conclusão lógica — é impossível haver negligente no INSS, dados os predicados fornecidos.",null,"Contradiz diretamente as premissas.","Implica que há negligentes no INSS, o que contradiz as premissas."]},
{id:7,banca:"CESPE",concurso:"inss",materia:"Matemática",ano:2022,enunciado:"Um servidor recebe salário de R$ 4.000,00 e terá reajuste de 7,5%. Seu novo salário será:",alternativas:["R$ 4.280,00","R$ 4.300,00","R$ 4.320,00","R$ 4.350,00"],correta:1,explicacao_certa:"Reajuste = 4.000 × 0,075 = R$ 300,00. Novo salário = 4.000 + 300 = R$ 4.300,00.",explicacoes_erradas:["R$ 4.280 = 4.000 × 1,07 = reajuste de 7%, não 7,5%.",null,"R$ 4.320 = 4.000 × 1,08 = reajuste de 8%.","R$ 4.350 = 4.000 × 1,0875 — não corresponde a 7,5%."]},
{id:8,banca:"CESPE",concurso:"inss",materia:"Atualidades",ano:2022,enunciado:"O Cadastro Único (CadÚnico) é utilizado principalmente para:",alternativas:["Controlar o IR de pessoas físicas de baixa renda.","Identificar e caracterizar as famílias de baixa renda para acesso a programas sociais.","Registrar os segurados do RGPS para concessão de aposentadoria.","Cadastrar empresas de pequeno porte para crédito público."],correta:1,explicacao_certa:"O CadÚnico (Decreto 6.135/2007) é o instrumento de identificação socioeconômica das famílias de baixa renda, base para acesso ao Bolsa Família, Minha Casa Minha Vida, tarifas sociais etc.",explicacoes_erradas:["O controle do IR é feito pela Receita Federal. O CadÚnico não tem essa função.",null,"O cadastro de segurados do RGPS é mantido pelo INSS/CNIS, não pelo CadÚnico.","Cadastro de empresas de pequeno porte é feito pelo SIMEI/CNPJ na Receita Federal."]},
{id:9,banca:"CESPE",concurso:"prf",materia:"Legislação de Trânsito",ano:2023,enunciado:"Segundo o CTB, a ingestão de qualquer quantidade de álcool pelo condutor:",alternativas:["É permitida se o índice ficar abaixo de 0,6 dg/L de sangue.","Pode resultar em autuação mesmo sem teste do bafômetro, mediante outros sinais de alteração.","Só é punível quando o condutor estiver visivelmente embriagado.","Implica apenas multa, sem suspensão do direito de dirigir."],correta:1,explicacao_certa:"A Lei Seca adota tolerância zero. Além do etilômetro, agentes podem usar outros meios probatórios (vídeo, testemunha, sinais clínicos) para autuar.",explicacoes_erradas:["O CTB atual adota tolerância ZERO — qualquer concentração de álcool é infração.",null,"Não é necessário estar 'visivelmente' embriagado. Qualquer sinal verificável autoriza a autuação.","A infração gera multa gravíssima, retenção do veículo E suspensão do direito de dirigir."]},
{id:10,banca:"CESPE",concurso:"prf",materia:"Direito Constitucional",ano:2023,enunciado:"A Polícia Rodoviária Federal, nos termos da CF/88:",alternativas:["É órgão permanente da União destinado ao policiamento ostensivo das rodovias federais.","Integra a segurança pública estadual nos trechos de rodovias federais nos estados.","Tem competência para investigar crimes em qualquer estrada do território nacional.","É subordinada diretamente ao Ministério da Defesa."],correta:0,explicacao_certa:"Art. 144, §2° CF/88: a PRF, órgão permanente, organizado e mantido pela União, destina-se ao patrulhamento ostensivo das rodovias federais.",explicacoes_erradas:[null,"A PRF é órgão FEDERAL da segurança pública da União (art. 144 CF), não da segurança pública estadual.","A PRF tem competência nas RODOVIAS FEDERAIS. Estradas estaduais são competência das PMs estaduais.","A PRF está subordinada ao Ministério da Justiça e Segurança Pública."]},
{id:11,banca:"CESPE",concurso:"prf",materia:"Direito Penal",ano:2022,enunciado:"O crime de embriaguez ao volante (art. 306 CTB) é:",alternativas:["Crime formal, que se consuma independentemente de resultado lesivo.","Crime material, que exige resultado de lesão corporal ou morte.","Só configurado com concentração acima de 0,6 g/L no sangue.","Contravenção penal, punida com multa."],correta:0,explicacao_certa:"O art. 306 CTB tipifica crime de perigo abstrato (formal): conduzir sob influência de álcool (≥0,34 mg/L no ar alveolar). Consuma-se com a conduta, sem exigir resultado lesivo.",explicacoes_erradas:[null,"Crime material exige resultado. O art. 306 CTB é crime de perigo — consuma-se com a conduta de dirigir embriagado.","O limite do CRIME é 0,34 mg/L no ar alveolar. Qualquer quantidade configura INFRAÇÃO ADMINISTRATIVA.","É CRIME punido com detenção de 6 meses a 3 anos + multa + suspensão. Não é contravenção."]},
{id:12,banca:"CESPE",concurso:"prf",materia:"Raciocínio Lógico",ano:2023,enunciado:"Uma viatura percorre 240 km em 3 horas. Se aumentar a velocidade em 20%, quanto tempo levará?",alternativas:["2h20min","2h30min","2h45min","3h20min"],correta:1,explicacao_certa:"Velocidade original = 80 km/h. Nova = 80×1,20 = 96 km/h. Tempo = 240/96 = 2,5h = 2h30min.",explicacoes_erradas:["2h20min ≈ 102,8 km/h — não é +20% de 80 km/h.",null,"2h45min ≈ 87,3 km/h — aumento de apenas ~9%, não 20%.","3h20min seria mais lento que a viagem original. Aumentar velocidade diminui o tempo."]},
{id:13,banca:"CESPE",concurso:"pf",materia:"Direito Penal",ano:2023,enunciado:"O crime tentado, segundo o Código Penal, é punido:",alternativas:["Com a mesma pena do crime consumado.","Com redução de pena de 1/3 a 2/3, quanto mais distante da consumação.","Com redução fixa de 1/2 da pena.","Apenas com medida de segurança."],correta:1,explicacao_certa:"Art. 14, parágrafo único CP: pena do crime consumado reduzida de 1 a 2/3. Quanto mais próxima da consumação, menor a redução.",explicacoes_erradas:["A mesma pena violaria a proporcionalidade. O art. 14 § único CP determina redução.",null,"Não existe redução fixa de 1/2 para tentativa no CP.","Tentativa resulta em pena privativa de liberdade reduzida, não apenas medida de segurança."]},
{id:14,banca:"CESPE",concurso:"pf",materia:"Direito Processual Penal",ano:2023,enunciado:"Sobre o inquérito policial, é CORRETO afirmar que:",alternativas:["É peça acusatória que vincula o MP ao oferecimento da denúncia.","É procedimento administrativo, inquisitorial, sigiloso e dispensável.","Pode ser instaurado pelo MP para fins de ação penal.","O indiciado tem direito ao contraditório durante o inquérito."],correta:1,explicacao_certa:"O IP é procedimento administrativo, inquisitorial (sem contraditório pleno), sigiloso (art. 20 CPP) e dispensável — o MP pode oferecer denúncia sem ele.",explicacoes_erradas:["O IP é peça INFORMATIVA, não acusatória. Não vincula o MP.",null,"O IP é presidido pelo Delegado. O MP tem seu próprio PIC (Procedimento Investigatório Criminal).","O IP é inquisitorial. O investigado tem direito ao silêncio, mas não ao contraditório pleno como na ação penal."]},
{id:15,banca:"CESPE",concurso:"pf",materia:"Direito Constitucional",ano:2022,enunciado:"Sobre o mandado de segurança, é CORRETO afirmar:",alternativas:["Pode ser impetrado contra ato de particular que exerça atribuição do poder público.","Cabe para proteger qualquer direito ameaçado por qualquer ato.","Não admite liminar em hipótese alguma.","Seu prazo decadencial é de 180 dias."],correta:0,explicacao_certa:"Lei 12.016/2009, art. 1°: o MS cabe contra ato de autoridade, incluindo pessoas privadas no exercício de atribuições do Poder Público (delegatárias).",explicacoes_erradas:[null,"O MS exige direito LÍQUIDO E CERTO ameaçado por ato de AUTORIDADE — não qualquer direito.","A Lei 12.016/2009, art. 7°, III, expressamente prevê liminar.","O prazo é de 120 dias (art. 23 da Lei 12.016/2009), não 180."]},
{id:16,banca:"CESPE",concurso:"receita",materia:"Direito Tributário",ano:2023,enunciado:"Sobre o princípio da legalidade tributária (art. 150, I CF/88):",alternativas:["Nenhum tributo pode ser criado ou aumentado sem lei que o estabeleça.","As alíquotas do IPI podem ser alteradas por decreto sem qualquer restrição.","Medidas provisórias não podem criar tributos em nenhuma hipótese.","O Executivo pode criar tributos por decreto em urgência fiscal."],correta:0,explicacao_certa:"Art. 150, I CF/88: é vedado exigir ou aumentar tributo sem lei que o estabeleça — princípio da estrita legalidade tributária (nullum tributum sine lege).",explicacoes_erradas:[null,"IPI pode ter alíquota alterada por decreto (art. 153, §1° CF) — EXCEÇÃO expressa. Mas o decreto respeita os limites da lei de base.","MP pode criar tributos (art. 62, §2° CF), exceto os reservados à Lei Complementar. A vedação não é absoluta.","Decretos têm hierarquia inferior à lei. Criar tributos por decreto violaria o art. 150, I CF."]},
{id:17,banca:"CESPE",concurso:"receita",materia:"Direito Tributário",ano:2022,enunciado:"O lançamento tributário por homologação caracteriza-se por:",alternativas:["Ser realizado de ofício pela autoridade fiscal, sem participação do contribuinte.","O contribuinte apurar, declarar e recolher o tributo, cabendo ao Fisco homologar.","Depender de prévia notificação ao contribuinte pela autoridade fiscal.","Ser aplicável exclusivamente ao IPTU e ao IPVA."],correta:1,explicacao_certa:"Lançamento por homologação (art. 150 CTN): o contribuinte apura, declara e recolhe o valor; a autoridade fiscal apenas homologa o pagamento. Ex.: IR, ICMS, IPI.",explicacoes_erradas:["Isso descreve o lançamento DE OFÍCIO (art. 149 CTN).",null,"No lançamento por homologação, não há notificação prévia — a iniciativa é do próprio contribuinte.","O lançamento por homologação é o mais comum: IR, IPI, ICMS, PIS, COFINS. O IPTU/IPVA usam lançamento de ofício."]},
{id:18,banca:"CESPE",concurso:"tcu",materia:"Direito Constitucional",ano:2022,enunciado:"Compete ao Tribunal de Contas da União, segundo a CF/88:",alternativas:["Julgar as contas dos administradores e responsáveis por dinheiros públicos federais.","Processar mandados de segurança contra atos do Presidente da República.","Apreciar a constitucionalidade de leis municipais por ação direta.","Exercer função jurisdicional administrativa em caráter definitivo."],correta:0,explicacao_certa:"Art. 71, II CF/88: TCU julga as contas dos administradores e demais responsáveis por dinheiros, bens e valores públicos da administração federal direta e indireta.",explicacoes_erradas:[null,"MS contra o Presidente são competência originária do STF (art. 102, I, 'd' CF).","Controle de constitucionalidade de leis municipais em face da CF é competência do STF via ADPF.","Decisões do TCU têm natureza ADMINISTRATIVA. O Judiciário pode revê-las quanto à legalidade."]},
{id:19,banca:"CESPE",concurso:"tcu",materia:"Direito Administrativo",ano:2023,enunciado:"Sobre licitação pública na Lei 14.133/2021 (Nova Lei de Licitações), é CORRETO:",alternativas:["O pregão eletrônico foi extinto e substituído pelo diálogo competitivo.","A dispensa de licitação foi abolida.","O pregão é a modalidade preferencial para bens e serviços comuns.","Licitações internacionais são vedadas pela nova lei."],correta:2,explicacao_certa:"A Lei 14.133/2021 mantém o pregão como modalidade preferencial para bens e serviços comuns (art. 6°, XLI), com prioridade para a forma eletrônica.",explicacoes_erradas:["O pregão eletrônico foi MANTIDO e é preferencial. O diálogo competitivo é nova modalidade para situações específicas.",null,"A dispensa de licitação foi mantida (arts. 74-75 da Lei 14.133/2021), em hipóteses taxativas.","Licitações internacionais são permitidas, com regras específicas previstas na lei."]},
{id:20,banca:"FCC",concurso:"trt",materia:"Direito do Trabalho",ano:2023,enunciado:"O aviso prévio proporcional ao tempo de serviço (Lei 12.506/2011) é de:",alternativas:["30 dias + 3 dias por ano além do primeiro, até máximo de 90 dias total.","15 dias fixos para todos.","60 dias fixos independentemente do tempo de serviço.","30 dias apenas para contratos indeterminados superiores a 1 ano."],correta:0,explicacao_certa:"Lei 12.506/2011 + art. 487 CLT: aviso prévio mínimo de 30 dias + 3 dias por ano de serviço completo além do primeiro, teto de 90 dias totais (30 + até 60 adicionais).",explicacoes_erradas:[null,"15 dias era regra anterior à CF/88. A Constituição (art. 7°, XXI) garantiu mínimo de 30 dias.","60 dias fixos não corresponde à legislação. O teto é 90 dias.","A proporcionalidade depende do tempo de serviço, e a afirmação é incompleta."]},
{id:21,banca:"VUNESP",concurso:"caixa",materia:"Matemática",ano:2023,enunciado:"Capital de R$ 5.000 a juros simples de 2% ao mês. Montante após 6 meses:",alternativas:["R$ 5.500,00","R$ 5.600,00","R$ 5.612,00","R$ 6.000,00"],correta:1,explicacao_certa:"J = 5.000 × 0,02 × 6 = R$ 600. Montante = 5.000 + 600 = R$ 5.600,00.",explicacoes_erradas:["R$ 5.500 = t de 5 meses, não 6.",null,"R$ 5.612 seria juros compostos, mas a questão especifica simples.","R$ 6.000 implicaria 10 meses, não 6."]},
{id:22,banca:"VUNESP",concurso:"caixa",materia:"Informática",ano:2022,enunciado:"Qual protocolo é responsável pelo envio de e-mails entre servidores?",alternativas:["IMAP","POP3","SMTP","HTTP"],correta:2,explicacao_certa:"SMTP (porta 25/587/465) é o protocolo padrão para ENVIO e transferência de e-mails entre servidores MTA.",explicacoes_erradas:["IMAP (porta 143/993) é para RECEBIMENTO e gerenciamento no servidor.","POP3 (porta 110/995) é para RECEBIMENTO, baixando e-mails para o cliente local.",null,"HTTP é protocolo web — não é protocolo de e-mail."]},
{id:23,banca:"CESPE",concurso:"pf",materia:"Raciocínio Lógico",ano:2023,enunciado:"Se P → Q e Q → R são verdadeiros, então:",alternativas:["R → P é verdadeiro.","P → R é verdadeiro.","¬P → ¬R é verdadeiro.","P ↔ R é verdadeiro."],correta:1,explicacao_certa:"Silogismo hipotético: se P→Q e Q→R, por transitividade P→R.",explicacoes_erradas:["R→P seria a recíproca — não se deduz por silogismo.",null,"¬P→¬R é a inversa — inválida. A contrapositiva correta seria ¬R→¬P.","P↔R exigiria P→R E R→P. Das premissas deduzimos apenas P→R."]},
{id:24,banca:"CESPE",concurso:"inss",materia:"Direito Previdenciário",ano:2023,enunciado:"O benefício de prestação continuada (BPC/LOAS) exige:",alternativas:["Contribuição mínima de 12 meses ao RGPS e renda per capita abaixo de 1/4 do SM.","Não possuir meios de prover a própria manutenção, com renda familiar per capita abaixo de 1/4 do SM.","Ter sido segurado do RGPS por mínimo de 5 anos e estar em vulnerabilidade social.","Renda per capita abaixo de 1/2 do SM, independentemente de outros requisitos."],correta:1,explicacao_certa:"Art. 203, V CF/88 e Lei 8.742/93 (LOAS): o BPC não exige contribuição prévia. É para idoso (≥65 anos) ou PcD que comprove não possuir meios de subsistência e renda per capita < 1/4 do SM.",explicacoes_erradas:["O BPC NÃO exige contribuição ao RGPS. É benefício assistencial, não previdenciário.",null,"Não há exigência de período como segurado. O BPC é da assistência social.","O critério de renda é 1/4 do SM (não 1/2). Além disso, há outros requisitos."]},
{id:25,banca:"CESPE",concurso:"prf",materia:"Informática",ano:2022,enunciado:"Uma rede VPN (Virtual Private Network):",alternativas:["É uma rede física dedicada, de propriedade exclusiva da empresa.","Cria um túnel criptografado que protege os dados transmitidos pela internet.","Funciona apenas em redes locais (LAN) corporativas.","Substitui o protocolo HTTP por SMTP para maior segurança."],correta:1,explicacao_certa:"VPN cria um túnel criptografado entre dois pontos, permitindo tráfego seguro pela internet pública como se estivessem na mesma rede privada.",explicacoes_erradas:["VPN é rede VIRTUAL, não física. Usa a internet pública como infraestrutura.",null,"VPN funciona exatamente para conectar usuários remotos à rede corporativa PELA INTERNET.","VPN não substitui protocolos de aplicação — opera na camada de rede/transporte."]},
{id:26,banca:"CESPE",concurso:"prf",materia:"Matemática",ano:2023,enunciado:"Em um posto de fiscalização, 60% dos veículos são carros, 25% caminhões e o restante motocicletas. Se foram abordados 400 veículos, quantas motocicletas?",alternativas:["40","60","80","100"],correta:1,explicacao_certa:"Motocicletas = 100% − 60% − 25% = 15%. Total = 400 × 0,15 = 60 motocicletas.",explicacoes_erradas:["40 = 400 × 0,10 = 10% — mas motocicletas representam 15%.",null,"80 = 400 × 0,20 = 20% — incorreto.","100 = 400 × 0,25 = 25% — esse é o percentual de caminhões."]},
{id:27,banca:"CESPE",concurso:"pf",materia:"Direito Penal",ano:2022,enunciado:"O crime de tráfico de drogas (art. 33 Lei 11.343/2006) admite redução de pena quando:",alternativas:["O réu for reincidente com bons antecedentes.","O agente for primário, de bons antecedentes, não se dedicar ao crime nem integrar organização criminosa.","A quantidade de droga for destinada ao consumo pessoal.","O réu colaborar com as investigações após a condenação."],correta:1,explicacao_certa:"Art. 33, §4° Lei 11.343/2006 (traficante privilegiado): se o agente for primário, bons antecedentes, não se dedique a atividades criminosas nem integre organização criminosa, redução de 1/6 a 2/3.",explicacoes_erradas:["Reincidente NÃO pode se beneficiar da redução do §4°. A lei exige primariedade.",null,"Quantidade para consumo pessoal caracteriza o art. 28 (porte), não o tráfico do art. 33. São tipos penais distintos.","Colaboração após condenação pode gerar outros benefícios, mas não se confunde com a causa de diminuição do §4°."]},
{id:28,banca:"FCC",concurso:"trt",materia:"Direito do Trabalho",ano:2022,enunciado:"A prescrição do direito de ação trabalhista para empregado urbano é:",alternativas:["5 anos durante o contrato e 2 anos após a extinção.","2 anos após a extinção, sem limite durante o vínculo.","5 anos sempre, independentemente da extinção.","1 ano após a extinção do contrato."],correta:0,explicacao_certa:"Art. 7°, XXIX CF/88: prescrição de 5 anos durante o contrato e de 2 anos após a extinção do vínculo para ajuizar a ação.",explicacoes_erradas:[null,"O prazo de 2 anos é pós-rescisão. Durante o vínculo corre o prazo de 5 anos.","5 anos sempre não está correto: o prazo bienal pós-rescisão é fatal.","1 ano não corresponde a nenhum prazo prescricional trabalhista da CF/88."]},
{id:29,banca:"CESPE",concurso:"receita",materia:"Matemática",ano:2023,enunciado:"Um bem foi comprado por R$ 8.000 e vendido com lucro de 35%. O preço de venda foi:",alternativas:["R$ 10.400,00","R$ 10.800,00","R$ 11.000,00","R$ 10.200,00"],correta:1,explicacao_certa:"PV = 8.000 × 1,35 = R$ 10.800,00. Lucro = 8.000 × 0,35 = R$ 2.800. PV = 8.000 + 2.800 = R$ 10.800.",explicacoes_erradas:["R$ 10.400 = 8.000 × 1,30 = lucro de 30%, não 35%.",null,"R$ 11.000 = 8.000 × 1,375 = lucro de 37,5%.","R$ 10.200 = 8.000 × 1,275 = lucro de 27,5%."]},
{id:30,banca:"CESPE",concurso:"inss",materia:"Direito Administrativo",ano:2021,enunciado:"O servidor público estável perde o cargo somente:",alternativas:["Por decisão do chefe imediato fundamentada em relatório de desempenho.","Por sentença judicial transitada em julgado, processo administrativo ou avaliação periódica de desempenho.","Por ato discricionário do Ministro, independentemente de processo.","Por decisão do Congresso Nacional em interesse público relevante."],correta:1,explicacao_certa:"Art. 41, §1° CF/88: o estável só perde o cargo por sentença judicial transitada em julgado, processo administrativo com ampla defesa, ou avaliação periódica de desempenho.",explicacoes_erradas:["A demissão do estável não pode ocorrer por mera decisão do chefe imediato. Exige processo formal.",null,"Ato discricionário do Ministro não tem amparo constitucional para demissão de servidor estável.","O Congresso não tem competência para demitir servidores do Executivo."]},
];

// ─── CONSTANTES ───────────────────────────────────────────────────────────────
const BANCAS = {
  CESPE:{nome:"CESPE / CEBRASPE",cor:"#3b82f6",icone:"⚖️"},
  FCC:{nome:"FCC",cor:"#8b5cf6",icone:"📋"},
  VUNESP:{nome:"VUNESP",cor:"#f59e0b",icone:"🏛️"},
  FGV:{nome:"FGV",cor:"#10b981",icone:"🎓"},
  IBFC:{nome:"IBFC",cor:"#ef4444",icone:"📌"},
  QUADRIX:{nome:"QUADRIX",cor:"#06b6d4",icone:"🔷"},
};

const CONCURSOS_CONFIG = [
  {id:"inss",   nome:"INSS",           orgao:"Instituto Nacional do Seguro Social",   banca:"CESPE", materias:["Língua Portuguesa","Raciocínio Lógico","Direito Constitucional","Direito Administrativo","Direito Previdenciário","Informática","Atualidades","Matemática"],         vagas:"7.500",salario:"R$ 5.905",nivel:"Médio"},
  {id:"prf",    nome:"PRF",            orgao:"Polícia Rodoviária Federal",             banca:"CESPE", materias:["Língua Portuguesa","Raciocínio Lógico","Direito Constitucional","Direito Administrativo","Legislação de Trânsito","Direito Penal","Informática","Matemática"],         vagas:"1.500",salario:"R$ 14.982",nivel:"Superior"},
  {id:"pf",     nome:"PF",             orgao:"Polícia Federal",                        banca:"CESPE", materias:["Língua Portuguesa","Raciocínio Lógico","Direito Constitucional","Direito Administrativo","Direito Penal","Direito Processual Penal","Informática"],                    vagas:"192",  salario:"R$ 23.692",nivel:"Superior"},
  {id:"receita",nome:"Receita Federal",orgao:"Receita Federal do Brasil",              banca:"CESPE", materias:["Direito Tributário","Matemática","Direito Constitucional","Raciocínio Lógico","Língua Portuguesa"],                                                                     vagas:"230",  salario:"R$ 21.029",nivel:"Superior"},
  {id:"tcu",    nome:"TCU",            orgao:"Tribunal de Contas da União",            banca:"CESPE", materias:["Língua Portuguesa","Raciocínio Lógico","Direito Constitucional","Direito Administrativo","Administração Pública","Matemática"],                                        vagas:"30",   salario:"R$ 19.193",nivel:"Superior"},
  {id:"trf",    nome:"TRF",            orgao:"Tribunal Regional Federal",              banca:"FCC",   materias:["Língua Portuguesa","Raciocínio Lógico","Informática","Direito Constitucional","Legislação Específica"],                                                                 vagas:"400",  salario:"R$ 8.529",nivel:"Médio"},
  {id:"trt",    nome:"TRT",            orgao:"Tribunal Regional do Trabalho",          banca:"FCC",   materias:["Língua Portuguesa","Raciocínio Lógico","Direito Constitucional","Direito do Trabalho","Informática"],                                                                    vagas:"200",  salario:"R$ 12.455",nivel:"Superior"},
  {id:"caixa",  nome:"Caixa",          orgao:"Caixa Econômica Federal",                banca:"VUNESP",materias:["Língua Portuguesa","Raciocínio Lógico","Matemática","Atualidades","Informática"],                                                                                       vagas:"4.000",salario:"R$ 3.761",nivel:"Médio"},
];

const STORAGE_KEY = "concursos_questoes_v2";
const STATS_KEY = "concursos_stats_v2";

// ─── UTILS ────────────────────────────────────────────────────────────────────
const fmt = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
const accentColor = p => p>=70?"#22c55e":p>=50?"#f59e0b":"#ef4444";

function loadFromStorage(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ─── SMALL UI ─────────────────────────────────────────────────────────────────
const Badge = ({children,color="#3b82f6"}) => (
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:6,padding:"2px 9px",fontSize:11,fontWeight:700,display:"inline-block"}}>{children}</span>
);
const Pill = ({selected,onClick,children}) => (
  <button onClick={onClick} style={{background:selected?"#f59e0b":"#1e293b",color:selected?"#0f1729":"#94a3b8",border:selected?"1px solid #f59e0b":"1px solid #334155",borderRadius:8,padding:"7px 12px",cursor:"pointer",fontWeight:selected?700:500,fontSize:12,fontFamily:"inherit",whiteSpace:"nowrap"}}>{children}</button>
);
const Ring = ({pct,size=70,sw=7,color="#22c55e"}) => {
  const r=(size-sw)/2,c=2*Math.PI*r,o=c-(pct/100)*c;
  return <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#fff1" strokeWidth={sw}/>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={c} strokeDashoffset={o} strokeLinecap="round" style={{transition:"stroke-dashoffset .6s ease"}}/>
  </svg>;
};
const SectionTitle = ({children}) => (
  <div style={{fontSize:11,color:"#f59e0b",fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>{children}</div>
);
const ExplBox = ({icon,title,color,text}) => (
  <div style={{background:color+"11",borderRadius:12,padding:14,border:`1px solid ${color}33`}}>
    <div style={{fontSize:11,color,fontWeight:800,marginBottom:6}}>{icon} {title.toUpperCase()}</div>
    <p style={{color:"#94a3b8",fontSize:13,lineHeight:1.6,margin:0}}>{text}</p>
  </div>
);
const InfoBox = ({label,value,icon}) => (
  <div style={{background:"#0f172a",borderRadius:10,padding:"10px 12px"}}>
    <div style={{color:"#475569",fontSize:10,fontWeight:700,marginBottom:2}}>{icon} {label.toUpperCase()}</div>
    <div style={{color:"#e2e8f0",fontSize:12,fontWeight:600}}>{value}</div>
  </div>
);

// ─── QUIZ VIEW ────────────────────────────────────────────────────────────────
function QuizView({questoes, label, onFinish, onSaveHistory}) {
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [conf, setConf] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef(null);
  useEffect(()=>{timerRef.current=setInterval(()=>setElapsed(e=>e+1),1000);return()=>clearInterval(timerRef.current);},[]);
  const q = questoes[cur];
  const LETRAS = ["A","B","C","D"];
  function confirm(){if(sel===null)return;setConf(true);}
  function next(){
    const isCorreta=sel===q.correta;
    const newAns=[...answers,{...q,escolha:sel,correta:isCorreta}];
    setAnswers(newAns);
    if(cur+1>=questoes.length){clearInterval(timerRef.current);onSaveHistory(newAns);onFinish(newAns,elapsed);}
    else{setSel(null);setConf(false);setCur(c=>c+1);}
  }
  return (
    <div style={{paddingBottom:40}}>
      <div style={{marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#64748b",marginBottom:5}}>
          <span style={{fontWeight:600}}>{label} · {cur+1}/{questoes.length}</span>
          <span style={{color:"#f59e0b",fontWeight:700}}>⏱ {fmt(elapsed)}</span>
        </div>
        <div style={{background:"#1e293b",borderRadius:99,height:5}}>
          <div style={{width:`${(cur/questoes.length)*100}%`,height:"100%",borderRadius:99,background:"linear-gradient(90deg,#6366f1,#f59e0b)",transition:"width .3s"}}/>
        </div>
      </div>
      <div style={{background:"#1e293b",borderRadius:18,padding:20,marginBottom:14,border:"1px solid #334155"}}>
        <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
          {q.banca&&<Badge color={BANCAS[q.banca]?.cor||"#64748b"}>{q.banca}</Badge>}
          <Badge color="#06b6d4">{q.materia}</Badge>
          {q.ano&&<Badge color="#8b5cf6">{q.ano}</Badge>}
          {q.ia&&<Badge color="#6366f1">🤖 IA</Badge>}
        </div>
        <p style={{color:"#e2e8f0",fontSize:14,lineHeight:1.75,margin:0}}>{q.enunciado}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:9,marginBottom:16}}>
        {q.alternativas.map((alt,i)=>{
          let bg="#1e293b",border="#334155",color="#cbd5e1";
          if(conf){if(i===q.correta){bg="#14532d";border="#22c55e";color="#86efac";}else if(i===sel){bg="#7f1d1d";border="#ef4444";color="#fca5a5";}}
          else if(sel===i){bg="#1e3a5f";border="#6366f1";color="#a5b4fc";}
          return (
            <button key={i} onClick={()=>!conf&&setSel(i)} style={{background:bg,border:`2px solid ${border}`,borderRadius:13,padding:"13px 15px",cursor:conf?"default":"pointer",display:"flex",gap:10,alignItems:"flex-start",textAlign:"left",fontFamily:"inherit"}}>
              <span style={{minWidth:26,height:26,borderRadius:7,background:i===sel&&!conf?"#6366f1":i===q.correta&&conf?"#22c55e":i===sel&&conf?"#ef4444":"#334155",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:"#fff",flexShrink:0}}>
                {conf&&i===q.correta?"✓":conf&&i===sel&&i!==q.correta?"✗":LETRAS[i]}
              </span>
              <span style={{color,fontSize:13,lineHeight:1.5,flex:1}}>{alt}</span>
            </button>
          );
        })}
      </div>
      {conf&&(
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:14}}>
          <ExplBox icon="✅" title="Por que está CORRETA" color="#22c55e" text={q.explicacao_certa}/>
          {sel!==q.correta&&q.explicacoes_erradas?.[sel]&&(
            <ExplBox icon="❌" title={"Por que \""+LETRAS[sel]+"\" está ERRADA"} color="#ef4444" text={q.explicacoes_erradas[sel]}/>
          )}
        </div>
      )}
      <button onClick={conf?next:confirm} disabled={sel===null&&!conf} style={{width:"100%",background:sel!==null||conf?"#6366f1":"#374151",color:"#fff",border:"none",borderRadius:14,padding:15,fontWeight:800,fontSize:15,cursor:sel!==null||conf?"pointer":"not-allowed",fontFamily:"inherit"}}>
        {conf?cur+1>=questoes.length?"Ver Resultado →":"Próxima →":"Confirmar Resposta"}
      </button>
    </div>
  );
}

// ─── RESULT VIEW ──────────────────────────────────────────────────────────────
function ResultView({answers, tempo, onAgain, onHome}) {
  const total=answers.length, corretas=answers.filter(a=>a.correta).length;
  const pct=Math.round((corretas/total)*100);
  const byMat={};
  answers.forEach(a=>{if(!byMat[a.materia])byMat[a.materia]={t:0,c:0};byMat[a.materia].t++;if(a.correta)byMat[a.materia].c++;});
  const LETRAS=["A","B","C","D"];
  return (
    <div style={{paddingBottom:40}}>
      <div style={{background:"linear-gradient(135deg,#1e3a5f,#1a1a2e)",borderRadius:20,padding:28,textAlign:"center",marginBottom:20,border:"1px solid #334155"}}>
        <div style={{fontSize:44,marginBottom:8}}>{pct>=80?"🏆":pct>=60?"🥈":pct>=40?"🥉":"💪"}</div>
        <div style={{position:"relative",display:"inline-block",marginBottom:10}}>
          <Ring pct={pct} size={90} sw={8} color={accentColor(pct)}/>
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:20,fontWeight:800,color:accentColor(pct)}}>{pct}%</div>
        </div>
        <div style={{color:"#f1f5f9",fontWeight:800,fontSize:18}}>{corretas} de {total} questões</div>
        <div style={{color:"#64748b",fontSize:12,marginTop:4}}>⏱ {fmt(tempo)} total</div>
      </div>
      {Object.entries(byMat).map(([m,d])=>{const p=Math.round((d.c/d.t)*100);return(
        <div key={m} style={{background:"#1e293b",borderRadius:12,padding:"13px 15px",marginBottom:8,border:"1px solid #334155"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:"#e2e8f0",fontSize:13,fontWeight:600}}>{m}</span>
            <span style={{color:accentColor(p),fontWeight:800,fontSize:13}}>{d.c}/{d.t} · {p}%</span>
          </div>
          <div style={{background:"#0f172a",borderRadius:99,height:4}}>
            <div style={{width:`${p}%`,height:"100%",borderRadius:99,background:accentColor(p)}}/>
          </div>
        </div>
      );})}
      <SectionTitle>Revisão Detalhada</SectionTitle>
      {answers.map((a,i)=>(
        <div key={i} style={{background:"#1e293b",borderRadius:12,padding:14,marginBottom:8,border:`1px solid ${a.correta?"#22c55e33":"#ef444433"}`}}>
          <div style={{display:"flex",gap:8,marginBottom:a.correta?0:10}}>
            <span style={{flexShrink:0}}>{a.correta?"✅":"❌"}</span>
            <p style={{color:"#cbd5e1",fontSize:12,lineHeight:1.4,margin:0,flex:1}}>{a.enunciado}</p>
          </div>
          {!a.correta&&(
            <div style={{marginLeft:24,display:"flex",flexDirection:"column",gap:6}}>
              <div style={{background:"#14532d22",borderRadius:8,padding:"8px 10px"}}>
                <span style={{color:"#22c55e",fontSize:11,fontWeight:800}}>✓ CORRETA ({LETRAS[a.correta]}): </span>
                <span style={{color:"#86efac",fontSize:11}}>{a.explicacao_certa}</span>
              </div>
              {a.explicacoes_erradas?.[a.escolha]&&(
                <div style={{background:"#7f1d1d22",borderRadius:8,padding:"8px 10px"}}>
                  <span style={{color:"#ef4444",fontSize:11,fontWeight:800}}>✗ SUA ({LETRAS[a.escolha]}): </span>
                  <span style={{color:"#fca5a5",fontSize:11}}>{a.explicacoes_erradas[a.escolha]}</span>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
      <div style={{display:"flex",gap:10,marginTop:20}}>
        <button onClick={onAgain} style={{flex:1,background:"#6366f1",color:"#fff",border:"none",borderRadius:14,padding:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>Estudar de Novo</button>
        <button onClick={onHome} style={{flex:1,background:"#1e293b",color:"#94a3b8",border:"1px solid #334155",borderRadius:14,padding:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Início</button>
      </div>
    </div>
  );
}

// ─── ESTUDAR SCREEN ───────────────────────────────────────────────────────────
function EstudarScreen({allQuestoes, onSaveHistory}) {
  const [stage, setStage] = useState("filter");
  const [config, setConfig] = useState(null);
  const [questoes, setQuestoes] = useState(null);
  const [result, setResult] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState("");
  const [banca, setBanca] = useState(null);
  const [materia, setMateria] = useState(null);
  const [concurso, setConcurso] = useState(null);
  const [qtd, setQtd] = useState(10);

  const available = allQuestoes.filter(q=>{
    if(banca&&q.banca!==banca)return false;
    if(materia&&q.materia!==materia)return false;
    if(concurso&&q.concurso!==concurso)return false;
    return true;
  });

  async function generateMoreQuestions(concursoId, materiaFiltro, existingCount) {
    const conc = CONCURSOS_CONFIG.find(c=>c.id===concursoId) || CONCURSOS_CONFIG[0];
    const materiasParaGerar = materiaFiltro ? [materiaFiltro] : conc.materias;
    const materiaEscolhida = materiasParaGerar[Math.floor(Math.random()*materiasParaGerar.length)];
    setGenProgress("Gerando questões de " + materiaEscolhida + " para " + conc.nome + "...");
    try {
      const prompt = "Você é especialista em concursos públicos brasileiros. Gere EXATAMENTE 10 questoes de multipla escolha no estilo da banca " + conc.banca + " para o concurso " + conc.nome + " sobre a materia: " + materiaEscolhida + ". Retorne SOMENTE JSON valido, sem markdown, no formato: [{\"enunciado\":\"...\",\"alternativas\":[\"A) ...\",\"B) ...\",\"C) ...\",\"D) ...\"],\"correta\":0,\"explicacao_certa\":\"explicacao detalhada de por que a alternativa correta e correta\",\"explicacoes_erradas\":[\"por que A esta errada ou null se for a correta\",\"por que B esta errada ou null se for a correta\",\"por que C esta errada ou null se for a correta\",\"por que D esta errada ou null se for a correta\"]}]. Baseie-se na legislacao e doutrina brasileira vigente. Questoes de nivel medio-dificil.";
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-20250514",max_tokens:3000,
        system:prompt,
        messages:[{role:"user",content:"Gere 10 questoes de " + materiaEscolhida + " para o concurso " + conc.nome + " (banca " + conc.banca + ")."}]
      })});
      const json = await res.json();
      const text = json.content.map(b=>b.type==="text"?b.text:"").join("");
      const match = text.match(/\[[\s\S]*\]/);
      if(!match) return [];
      const qs = JSON.parse(match[0]);
      const nextId = Date.now();
      return qs.map((q,i)=>({
        ...q, id:nextId+i, banca:conc.banca, concurso:concursoId,
        materia:materiaEscolhida, ano:2024, ia:true
      }));
    } catch(e) { return []; }
  }

  async function start() {
    setGenerating(true);
    let pool = [...available];
    const concursoId = concurso || "inss";
    if(pool.length < qtd) {
      const needed = qtd - pool.length;
      const rounds = Math.ceil(needed/10);
      const generated = [];
      for(let i=0;i<rounds;i++) {
        const qs = await generateMoreQuestions(concursoId, materia, pool.length);
        generated.push(...qs);
      }
      if(generated.length > 0) {
        onSaveHistory([], generated);
        pool = [...pool, ...generated];
      }
    }
    const qs = [...pool].sort(()=>Math.random()-.5).slice(0,Math.min(qtd,pool.length));
    setQuestoes(qs);
    setGenerating(false);
    setGenProgress("");
    setStage("quiz");
  }

  if(generating) return (
    <div style={{textAlign:"center",padding:"80px 0"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{fontSize:40,marginBottom:16,display:"inline-block",animation:"spin 1.5s linear infinite"}}>⚙️</div>
      <div style={{color:"#f1f5f9",fontSize:16,fontWeight:700,marginBottom:8}}>Preparando suas questões...</div>
      <div style={{color:"#64748b",fontSize:13}}>{genProgress}</div>
    </div>
  );
  if(stage==="quiz") return <QuizView questoes={questoes} label={concurso?.toUpperCase()||"Banco"} onFinish={(r,t)=>{setResult({r,t});setStage("result");}} onSaveHistory={(ans)=>onSaveHistory(ans,[])}/>;
  if(stage==="result") return <ResultView answers={result.r} tempo={result.t} onAgain={()=>{setStage("filter");setResult(null);}} onHome={()=>{setStage("filter");setResult(null);}}/>;

  const uniqConcursos = [...new Set(allQuestoes.map(q=>q.concurso))];
  const totalDisp = available.length;

  return (
    <div style={{paddingBottom:40}}>
      <h2 style={{color:"#f1f5f9",fontSize:21,fontWeight:800,marginBottom:4}}>Banco de Questões</h2>
      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:20,flexWrap:"wrap"}}>
        <span style={{color:"#f59e0b",fontWeight:800,fontSize:14}}>{allQuestoes.length}</span>
        <span style={{color:"#64748b",fontSize:13}}>questões no banco</span>
        <span style={{color:"#334155"}}>·</span>
        <span style={{color:"#22c55e",fontWeight:700,fontSize:13}}>{totalDisp} com filtros atuais</span>
      </div>

      <div style={{marginBottom:20}}>
        <SectionTitle>Concurso</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          <Pill selected={!concurso} onClick={()=>setConcurso(null)}>Todos</Pill>
          {CONCURSOS_CONFIG.map(c=>(
            <Pill key={c.id} selected={concurso===c.id} onClick={()=>setConcurso(c.id)}>
              {c.nome}
            </Pill>
          ))}
        </div>
      </div>

      <div style={{marginBottom:20}}>
        <SectionTitle>Banca</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          <Pill selected={!banca} onClick={()=>setBanca(null)}>Todas</Pill>
          {Object.entries(BANCAS).map(([k,v])=><Pill key={k} selected={banca===k} onClick={()=>setBanca(k)}>{v.icone} {k}</Pill>)}
        </div>
      </div>

      <div style={{marginBottom:20}}>
        <SectionTitle>Matéria</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          <Pill selected={!materia} onClick={()=>setMateria(null)}>Todas</Pill>
          {[...new Set(allQuestoes.map(q=>q.materia))].map(m=>(
            <Pill key={m} selected={materia===m} onClick={()=>setMateria(m)}>{m}</Pill>
          ))}
        </div>
      </div>

      <div style={{marginBottom:24}}>
        <SectionTitle>Quantidade</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          {[10,20,30,50].map(n=><Pill key={n} selected={qtd===n} onClick={()=>setQtd(n)}>{n} questões</Pill>)}
        </div>
        <p style={{color:"#475569",fontSize:12,marginTop:8}}>
          Se faltar questões no banco, a IA gerará automaticamente mais {qtd - Math.min(qtd,totalDisp)} questão(ões).
        </p>
      </div>

      <button onClick={start} style={{width:"100%",background:"#f59e0b",color:"#0f1729",border:"none",borderRadius:14,padding:15,fontWeight:800,fontSize:15,cursor:"pointer",fontFamily:"inherit"}}>
        Iniciar {qtd} questões →
      </button>
    </div>
  );
}

// ─── IA SCREEN (geração por matéria) ─────────────────────────────────────────
function IAScreen({onSaveHistory}) {
  const [materia, setMateria] = useState(null);
  const [concurso, setConcurso] = useState("inss");
  const [nivel, setNivel] = useState("médio");
  const [loading, setLoading] = useState(false);
  const [questoes, setQuestoes] = useState(null);
  const [result, setResult] = useState(null);
  const [stage, setStage] = useState("config");

  const MATERIAS_TODAS = [...new Set(CONCURSOS_CONFIG.flatMap(c=>c.materias))];

  async function gerar() {
    if(!materia) return;
    setLoading(true);
    const conc = CONCURSOS_CONFIG.find(c=>c.id===concurso);
    const nivelDesc = nivel==="fácil"?"conceitos basicos e definicoes":nivel==="médio"?"aplicacao pratica da norma":"casos concretos, jurisprudencia e pegadinhas avancadas";
    const systemMsg = "Voce e professor especialista em concursos publicos brasileiros. Gere EXATAMENTE 10 questoes de multipla escolha no estilo da banca " + conc.banca + " sobre a materia: " + materia + " para o concurso " + conc.nome + ". Nivel: " + nivel + " (" + nivelDesc + "). Retorne SOMENTE JSON valido sem markdown: [{\"enunciado\":\"...\",\"alternativas\":[\"A) ...\",\"B) ...\",\"C) ...\",\"D) ...\"],\"correta\":0,\"explicacao_certa\":\"explicacao detalhada e didatica\",\"explicacoes_erradas\":[\"por que A esta errada ou null se for a correta\",\"por que B...\",\"por que C...\",\"por que D...\"]}]";
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-20250514",max_tokens:3000,
        system:systemMsg,
        messages:[{role:"user",content:"Gere 10 questoes de " + materia + " para " + conc.nome + " nivel " + nivel + "."}]
      })});
      const json = await res.json();
      const text = json.content.map(b=>b.type==="text"?b.text:"").join("");
      const match = text.match(/\[[\s\S]*\]/);
      if(!match) throw new Error("Resposta invalida");
      const nextId = Date.now();
      const qs = JSON.parse(match[0]).map((q,i)=>({...q,id:nextId+i,banca:conc.banca,concurso,materia,ano:2024,ia:true}));
      onSaveHistory([], qs);
      setQuestoes(qs); setStage("quiz");
    } catch(e){ alert("Erro ao gerar: "+e.message); }
    setLoading(false);
  }

  if(stage==="quiz"&&questoes) return <QuizView questoes={questoes} label={"IA · "+materia} onFinish={(r,t)=>{setResult({r,t});setStage("result");}} onSaveHistory={(ans)=>onSaveHistory(ans,[])}/>;
  if(stage==="result") return <ResultView answers={result.r} tempo={result.t} onAgain={()=>{setStage("config");setResult(null);setQuestoes(null);}} onHome={()=>{setStage("config");setResult(null);setQuestoes(null);}}/>;

  return (
    <div style={{paddingBottom:40}}>
      <h2 style={{color:"#f1f5f9",fontSize:21,fontWeight:800,marginBottom:4}}>Questões com IA</h2>
      <p style={{color:"#64748b",fontSize:13,marginBottom:20}}>Geração ilimitada de questões no estilo da banca, com explicação de cada alternativa</p>
      <div style={{background:"linear-gradient(135deg,#1e3a5f,#0f172a)",borderRadius:16,padding:18,marginBottom:24,border:"1px solid #6366f133"}}>
        <div style={{fontSize:24,marginBottom:6}}>🤖</div>
        <div style={{color:"#a5b4fc",fontWeight:700,fontSize:14,marginBottom:4}}>10 questões geradas na hora</div>
        <div style={{color:"#64748b",fontSize:12,lineHeight:1.5}}>Questões inéditas no estilo da banca escolhida, com explicação de por que cada alternativa está certa ou errada.</div>
      </div>
      <div style={{marginBottom:20}}>
        <SectionTitle>Concurso Alvo</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          {CONCURSOS_CONFIG.map(c=><Pill key={c.id} selected={concurso===c.id} onClick={()=>setConcurso(c.id)}>{c.nome}</Pill>)}
        </div>
      </div>
      <div style={{marginBottom:20}}>
        <SectionTitle>Matéria</SectionTitle>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          {MATERIAS_TODAS.map(m=><Pill key={m} selected={materia===m} onClick={()=>setMateria(m)}>{m}</Pill>)}
        </div>
      </div>
      <div style={{marginBottom:24}}>
        <SectionTitle>Nível</SectionTitle>
        <div style={{display:"flex",gap:8}}>
          {[["fácil","🟢"],["médio","🟡"],["difícil","🔴"]].map(([n,e])=>(
            <Pill key={n} selected={nivel===n} onClick={()=>setNivel(n)}>{e} {n.charAt(0).toUpperCase()+n.slice(1)}</Pill>
          ))}
        </div>
      </div>
      <button onClick={gerar} disabled={!materia||loading} style={{width:"100%",background:materia&&!loading?"linear-gradient(135deg,#6366f1,#8b5cf6)":"#374151",color:materia&&!loading?"#fff":"#6b7280",border:"none",borderRadius:14,padding:16,fontWeight:800,fontSize:15,cursor:materia&&!loading?"pointer":"not-allowed",fontFamily:"inherit"}}>
        {loading?"⏳ Gerando 10 questões com IA...":"✨ Gerar 10 Questões com IA"}
      </button>
      {!materia&&<p style={{color:"#475569",fontSize:12,textAlign:"center",marginTop:8}}>Selecione uma matéria para continuar</p>}
    </div>
  );
}

// ─── CONCURSOS ABERTOS ────────────────────────────────────────────────────────
function AbertosScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aba, setAba] = useState("abertos");

  async function fetch_() {
    setLoading(true); setError(null);
    try {
      const systemMsg = "Pesquise concursos publicos federais brasileiros abertos e previstos em 2025/2026. Retorne SOMENTE um JSON valido sem markdown com a estrutura: {\"abertos\":[{\"nome\":\"...\",\"orgao\":\"...\",\"banca\":\"...\",\"vagas\":\"...\",\"inscricoes\":\"periodo\",\"data_prova\":\"...\",\"salario\":\"...\",\"nivel\":\"Superior ou Medio ou Fundamental\"}],\"previstos\":[{\"nome\":\"...\",\"orgao\":\"...\",\"banca_provavel\":\"...\",\"vagas_estimadas\":\"...\",\"previsao\":\"...\",\"obs\":\"...\"}],\"atualizado\":\"data de hoje\"}. Inclua no minimo 8 concursos abertos e 6 previstos. Priorize concursos federais relevantes como INSS, PF, PRF, Receita Federal, TCU, TRF, TRT, Caixa.";
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        model:"claude-sonnet-4-20250514",max_tokens:2500,
        tools:[{type:"web_search_20250305",name:"web_search"}],
        system:systemMsg,
        messages:[{role:"user",content:"Liste concursos publicos federais com inscricoes abertas e com edital previsto no Brasil em marco de 2026. Busque informacoes atualizadas."}]
      })});
      const json = await res.json();
      const text = json.content.map(b=>b.type==="text"?b.text:"").join("");
      const match = text.match(/\{[\s\S]*\}/);
      if(!match) throw new Error("Formato inválido na resposta");
      setData(JSON.parse(match[0]));
    } catch(e){ setError(e.message); }
    setLoading(false);
  }
  useEffect(()=>{ fetch_(); },[]);
  const list = aba==="abertos" ? (data?.abertos||[]) : (data?.previstos||[]);
  return (
    <div style={{paddingBottom:40}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
        <h2 style={{color:"#f1f5f9",fontSize:21,fontWeight:800,margin:0}}>Concursos</h2>
        <button onClick={fetch_} disabled={loading} style={{background:"#1e293b",border:"1px solid #334155",color:"#94a3b8",borderRadius:8,padding:"6px 12px",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>{loading?"⏳":"🔄"} Atualizar</button>
      </div>
      <p style={{color:"#475569",fontSize:12,marginBottom:16}}>{data?"Atualizado: "+(data.atualizado||"hoje")+" · busca em tempo real":"Buscando dados atualizados..."}</p>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        <Pill selected={aba==="abertos"} onClick={()=>setAba("abertos")}>✅ Inscrições Abertas</Pill>
        <Pill selected={aba==="previstos"} onClick={()=>setAba("previstos")}>🔔 Edital Previsto</Pill>
      </div>
      {loading&&<div style={{textAlign:"center",padding:"50px 0",color:"#64748b"}}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{fontSize:36,marginBottom:12,display:"inline-block",animation:"spin 1.5s linear infinite"}}>⚙️</div>
        <div>Buscando concursos em tempo real...</div>
      </div>}
      {error&&<div style={{background:"#7f1d1d33",border:"1px solid #ef444444",borderRadius:12,padding:16,color:"#fca5a5",fontSize:13}}>
        ⚠️ {error}
        <button onClick={fetch_} style={{display:"block",marginTop:8,background:"#ef4444",color:"#fff",border:"none",borderRadius:8,padding:"8px 16px",cursor:"pointer",fontFamily:"inherit",fontSize:12}}>Tentar novamente</button>
      </div>}
      {!loading&&!error&&aba==="abertos"&&list.map((c,i)=>(
        <div key={i} style={{background:"#1e293b",borderRadius:16,padding:18,marginBottom:12,border:"1px solid #22c55e22"}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:10}}>
            <div style={{flex:1}}><div style={{color:"#f1f5f9",fontWeight:800,fontSize:15,lineHeight:1.3}}>{c.nome}</div><div style={{color:"#64748b",fontSize:12,marginTop:2}}>{c.orgao}</div></div>
            <Badge color="#22c55e">ABERTO</Badge>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12}}>
            {c.banca&&<Badge color={BANCAS[c.banca]?.cor||"#94a3b8"}>{c.banca}</Badge>}
            {c.nivel&&<Badge color="#8b5cf6">{c.nivel}</Badge>}
            {c.vagas&&<Badge color="#f59e0b">{c.vagas} vagas</Badge>}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {c.inscricoes&&<InfoBox label="Inscrições" value={c.inscricoes} icon="📅"/>}
            {c.data_prova&&<InfoBox label="Prova" value={c.data_prova} icon="🗓️"/>}
            {c.salario&&<InfoBox label="Salário" value={c.salario} icon="💰"/>}
          </div>
        </div>
      ))}
      {!loading&&!error&&aba==="previstos"&&list.map((c,i)=>(
        <div key={i} style={{background:"#1e293b",borderRadius:16,padding:18,marginBottom:12,border:"1px solid #f59e0b22"}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:10}}>
            <div style={{flex:1}}><div style={{color:"#f1f5f9",fontWeight:800,fontSize:15,lineHeight:1.3}}>{c.nome}</div><div style={{color:"#64748b",fontSize:12,marginTop:2}}>{c.orgao}</div></div>
            <Badge color="#f59e0b">PREVISTO</Badge>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:10}}>
            {c.banca_provavel&&<Badge color={BANCAS[c.banca_provavel]?.cor||"#94a3b8"}>{c.banca_provavel}</Badge>}
            {c.vagas_estimadas&&<Badge color="#f59e0b">~{c.vagas_estimadas} vagas</Badge>}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {c.previsao&&<InfoBox label="Previsão" value={c.previsao} icon="🔔"/>}
            {c.obs&&<div style={{background:"#0f172a",borderRadius:10,padding:"10px 12px",gridColumn:"1/-1"}}><div style={{color:"#475569",fontSize:10,fontWeight:700,marginBottom:2}}>💬 OBS</div><div style={{color:"#94a3b8",fontSize:12}}>{c.obs}</div></div>}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── CONCURSOS INFO ───────────────────────────────────────────────────────────
function ConcursosScreen() {
  const [sel, setSel] = useState(null);
  if(sel) {
    const c=CONCURSOS_CONFIG.find(x=>x.id===sel), b=BANCAS[c.banca];
    return (
      <div style={{paddingBottom:40}}>
        <button onClick={()=>setSel(null)} style={{background:"none",border:"none",color:"#6366f1",cursor:"pointer",fontSize:14,fontWeight:700,marginBottom:16,padding:0,fontFamily:"inherit"}}>← Voltar</button>
        <div style={{background:"#1e293b",borderRadius:18,padding:22,marginBottom:18,border:"1px solid #334155"}}>
          <div style={{fontSize:28,marginBottom:10}}>{b.icone}</div>
          <h2 style={{color:"#f1f5f9",fontSize:20,fontWeight:800,margin:"0 0 6px"}}>{c.nome}</h2>
          <p style={{color:"#64748b",fontSize:13,margin:"0 0 18px"}}>{c.orgao}</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
            {[{l:"Banca",v:c.banca},{l:"Vagas",v:c.vagas},{l:"Nível",v:c.nivel}].map((x,i)=>(
              <div key={i} style={{background:"#0f172a",borderRadius:10,padding:"12px 8px",textAlign:"center"}}>
                <div style={{color:"#f59e0b",fontWeight:800,fontSize:14}}>{x.v}</div>
                <div style={{color:"#64748b",fontSize:10,marginTop:2,textTransform:"uppercase"}}>{x.l}</div>
              </div>
            ))}
          </div>
        </div>
        <SectionTitle>Matérias Cobradas</SectionTitle>
        {c.materias.map((m,i)=>(
          <div key={i} style={{background:"#1e293b",borderRadius:10,padding:"12px 14px",marginBottom:8,border:"1px solid #334155",display:"flex",justifyContent:"space-between"}}>
            <span style={{color:"#e2e8f0",fontSize:14}}>{m}</span><span>📚</span>
          </div>
        ))}
        <div style={{background:"#0f172a",borderRadius:12,padding:16,marginTop:16,border:"1px solid #1d4ed844"}}>
          <div style={{color:"#60a5fa",fontSize:12,fontWeight:700,marginBottom:4}}>💰 Remuneração Inicial</div>
          <div style={{color:"#f1f5f9",fontSize:22,fontWeight:800}}>{c.salario}</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{paddingBottom:40}}>
      <h2 style={{color:"#f1f5f9",fontSize:21,fontWeight:800,marginBottom:4}}>Concursos</h2>
      <p style={{color:"#64748b",fontSize:13,marginBottom:20}}>Bancas, matérias e salários por concurso</p>
      {CONCURSOS_CONFIG.map(c=>{const b=BANCAS[c.banca];return(
        <button key={c.id} onClick={()=>setSel(c.id)} style={{width:"100%",background:"#1e293b",border:"1px solid #334155",borderRadius:14,padding:16,cursor:"pointer",marginBottom:10,textAlign:"left",display:"flex",alignItems:"center",gap:12,fontFamily:"inherit"}}>
          <div style={{width:44,height:44,borderRadius:12,background:b.cor+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{b.icone}</div>
          <div style={{flex:1}}>
            <div style={{color:"#f1f5f9",fontWeight:700,fontSize:15}}>{c.nome}</div>
            <div style={{color:"#64748b",fontSize:11,marginTop:1}}>{c.orgao}</div>
            <div style={{display:"flex",gap:5,marginTop:7,flexWrap:"wrap"}}>
              <Badge color={b.cor}>{c.banca}</Badge>
              <Badge color="#475569">{c.nivel}</Badge>
              <Badge color="#0e7490">{c.materias.length} mat.</Badge>
            </div>
          </div>
          <span style={{color:"#334155",fontSize:20}}>›</span>
        </button>
      );})}
    </div>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function StatsScreen({statsData, allQuestoes}) {
  const h=statsData.historico;
  const total=h.length, corretas=h.filter(x=>x.correta).length;
  const pct=total>0?Math.round((corretas/total)*100):0;
  const tempoTotal=h.reduce((a,b)=>a+(b.tempo||0),0);
  const byMat={}, byBanca={}, byConcurso={};
  h.forEach(x=>{
    if(!byMat[x.materia])byMat[x.materia]={t:0,c:0};byMat[x.materia].t++;if(x.correta)byMat[x.materia].c++;
    if(!byBanca[x.banca])byBanca[x.banca]={t:0,c:0};byBanca[x.banca].t++;if(x.correta)byBanca[x.banca].c++;
    if(!byConcurso[x.concurso])byConcurso[x.concurso]={t:0,c:0};byConcurso[x.concurso].t++;if(x.correta)byConcurso[x.concurso].c++;
  });
  if(!total) return (
    <div style={{textAlign:"center",padding:"60px 0"}}>
      <div style={{fontSize:48,marginBottom:12}}>📊</div>
      <div style={{color:"#f1f5f9",fontSize:18,fontWeight:700,marginBottom:6}}>Sem histórico ainda</div>
      <div style={{color:"#64748b",fontSize:13}}>Responda questões para ver seu desempenho</div>
    </div>
  );
  return (
    <div style={{paddingBottom:40}}>
      <h2 style={{color:"#f1f5f9",fontSize:21,fontWeight:800,marginBottom:4}}>Desempenho</h2>
      <p style={{color:"#64748b",fontSize:13,marginBottom:20}}>{total} questões respondidas · {allQuestoes.length} no banco</p>
      <div style={{background:"linear-gradient(135deg,#1e3a5f,#1a1a2e)",borderRadius:18,padding:22,marginBottom:20,display:"flex",alignItems:"center",gap:18,border:"1px solid #334155"}}>
        <div style={{position:"relative"}}>
          <Ring pct={pct} size={76} sw={7} color={accentColor(pct)}/>
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:16,fontWeight:800,color:accentColor(pct)}}>{pct}%</div>
        </div>
        <div>
          <div style={{color:"#f1f5f9",fontWeight:800,fontSize:18}}>{corretas}/{total} corretas</div>
          <div style={{color:"#64748b",fontSize:12}}>Taxa de acerto geral</div>
          <div style={{color:"#f59e0b",fontSize:12,marginTop:4}}>⏱ {fmt(tempoTotal)} estudados</div>
        </div>
      </div>
      {Object.keys(byConcurso).length>0&&<>
        <SectionTitle>Por Concurso</SectionTitle>
        {Object.entries(byConcurso).map(([k,d])=>{const p=Math.round((d.c/d.t)*100),c=CONCURSOS_CONFIG.find(x=>x.id===k);return(
          <div key={k} style={{background:"#1e293b",borderRadius:12,padding:"13px 15px",marginBottom:8,border:"1px solid #334155",display:"flex",alignItems:"center",gap:10}}>
            <div style={{flex:1}}><div style={{color:"#e2e8f0",fontSize:13,fontWeight:700}}>{c?.nome||k.toUpperCase()}</div><div style={{color:"#64748b",fontSize:11}}>{d.t} questões</div></div>
            <div style={{textAlign:"right"}}><div style={{color:accentColor(p),fontWeight:800,fontSize:15}}>{p}%</div><div style={{color:"#475569",fontSize:10}}>{d.c}/{d.t}</div></div>
          </div>
        );})}
      </>}
      {Object.keys(byMat).length>0&&<>
        <SectionTitle>Por Matéria</SectionTitle>
        {Object.entries(byMat).sort((a,b)=>b[1].t-a[1].t).map(([m,d])=>{const p=Math.round((d.c/d.t)*100);return(
          <div key={m} style={{background:"#1e293b",borderRadius:12,padding:"13px 15px",marginBottom:8,border:"1px solid #334155"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{color:"#e2e8f0",fontSize:13,fontWeight:600}}>{m}</span>
              <span style={{color:accentColor(p),fontWeight:800,fontSize:13}}>{p}%</span>
            </div>
            <div style={{background:"#0f172a",borderRadius:99,height:4}}><div style={{width:`${p}%`,height:"100%",borderRadius:99,background:accentColor(p)}}/></div>
            <div style={{color:"#475569",fontSize:10,marginTop:4}}>{d.c}/{d.t} corretas</div>
          </div>
        );})}
      </>}
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeScreen({statsData, allQuestoes, onNavigate}) {
  const h=statsData.historico;
  const total=h.length, corretas=h.filter(x=>x.correta).length;
  const pct=total>0?Math.round((corretas/total)*100):0;
  const tempoTotal=h.reduce((a,b)=>a+(b.tempo||0),0);
  const iaCount=allQuestoes.filter(q=>q.ia).length;
  return (
    <div style={{paddingBottom:40}}>
      <div style={{background:"linear-gradient(135deg,#1e3a5f 0%,#0f2844 50%,#1a1a2e 100%)",borderRadius:20,padding:"36px 28px",marginBottom:24,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-50,right:-50,width:200,height:200,background:"#f59e0b15",borderRadius:"50%"}}/>
        <div style={{position:"relative"}}>
          <div style={{fontSize:11,color:"#475569",fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:8}}>Banco de Questões</div>
          <h1 style={{fontSize:26,fontWeight:800,color:"#fff",margin:"0 0 6px",lineHeight:1.2}}>Concursos<br/><span style={{color:"#f59e0b"}}>Públicos BR</span></h1>
          <p style={{color:"#64748b",fontSize:13,margin:"0 0 22px"}}>INSS · PF · PRF · Receita · TCU · TRF · TRT · Caixa</p>
          <button onClick={()=>onNavigate("estudar")} style={{background:"#f59e0b",color:"#0f2844",border:"none",borderRadius:12,padding:"12px 26px",fontWeight:800,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>🚀 Estudar Agora</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
        {[
          {label:"No Banco",value:allQuestoes.length,sub:iaCount>0?iaCount+" geradas por IA":"base + IA",icon:"📚",accent:"#06b6d4"},
          {label:"Acerto",value:total>0?`${pct}%`:"—",sub:total+" respondidas",icon:"🎯",accent:accentColor(pct)},
          {label:"Tempo",value:fmt(tempoTotal),sub:"tempo estudado",icon:"⏱️",accent:"#f59e0b"},
          {label:"Corretas",value:corretas,sub:`de ${total} questões`,icon:"✅",accent:"#22c55e"},
        ].map((c,i)=>(
          <div key={i} style={{background:"#1e293b",borderRadius:14,padding:"16px 14px",border:`1px solid ${c.accent}22`}}>
            <div style={{fontSize:20,marginBottom:6}}>{c.icon}</div>
            <div style={{fontSize:22,fontWeight:800,color:c.accent,lineHeight:1}}>{c.value}</div>
            <div style={{fontSize:10,color:"#64748b",marginTop:3,fontWeight:600,textTransform:"uppercase"}}>{c.label}</div>
            <div style={{fontSize:10,color:"#334155",marginTop:1}}>{c.sub}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {[
          {icon:"📝",label:"Banco de Questões",sub:"Questões reais + geração automática por IA",screen:"estudar",accent:"#f59e0b"},
          {icon:"🤖",label:"Questões com IA",sub:"10 questões inéditas por matéria e banca",screen:"ia",accent:"#6366f1"},
          {icon:"🔔",label:"Concursos Abertos",sub:"Editais e datas atualizados em tempo real",screen:"abertos",accent:"#22c55e"},
          {icon:"🏛️",label:"Explorar Concursos",sub:"Bancas, matérias e salários",screen:"concursos",accent:"#06b6d4"},
        ].map((item,i)=>(
          <button key={i} onClick={()=>onNavigate(item.screen)} style={{background:"#1e293b",border:"1px solid #ffffff08",borderRadius:14,padding:"14px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left",fontFamily:"inherit"}}>
            <div style={{width:42,height:42,borderRadius:11,background:item.accent+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0}}>{item.icon}</div>
            <div style={{flex:1}}>
              <div style={{color:"#f1f5f9",fontWeight:700,fontSize:14}}>{item.label}</div>
              <div style={{color:"#64748b",fontSize:11,marginTop:1}}>{item.sub}</div>
            </div>
            <span style={{color:"#334155",fontSize:18}}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
const TABS = [
  {id:"home",icon:"🏠",label:"Início"},
  {id:"estudar",icon:"📝",label:"Banco"},
  {id:"ia",icon:"🤖",label:"IA"},
  {id:"abertos",icon:"🔔",label:"Abertos"},
  {id:"stats",icon:"📊",label:"Stats"},
];

export default function App() {
  const [tab, setTab] = useState("home");

  // Banco de questões: base + geradas por IA (salvas no localStorage)
  const [allQuestoes, setAllQuestoes] = useState(()=>{
    const saved = loadFromStorage(STORAGE_KEY, []);
    const savedIds = new Set(saved.map(q=>q.id));
    const base = QUESTOES_BASE.filter(q=>!savedIds.has(q.id));
    return [...QUESTOES_BASE, ...saved.filter(q=>q.ia)];
  });

  // Estatísticas do usuário
  const [statsData, setStatsData] = useState(()=>loadFromStorage(STATS_KEY, {historico:[]}));

  function handleSave(answeredQs, newQuestoes) {
    if(answeredQs.length > 0) {
      const newStats = {...statsData, historico:[...statsData.historico, ...answeredQs]};
      setStatsData(newStats);
      saveToStorage(STATS_KEY, newStats);
    }
    if(newQuestoes.length > 0) {
      setAllQuestoes(prev=>{
        const existingIds = new Set(prev.map(q=>q.id));
        const novas = newQuestoes.filter(q=>!existingIds.has(q.id));
        const updated = [...prev, ...novas];
        const iaOnly = updated.filter(q=>q.ia);
        saveToStorage(STORAGE_KEY, iaOnly);
        return updated;
      });
    }
  }

  return (
    <div style={{background:"#0f172a",minHeight:"100vh",fontFamily:"'Plus Jakarta Sans',system-ui,sans-serif",color:"#f1f5f9"}}>
      <style>{FONT}</style>
      <div style={{maxWidth:480,margin:"0 auto",padding:"0 16px",paddingTop:24,paddingBottom:84}}>
        {tab==="home"      && <HomeScreen statsData={statsData} allQuestoes={allQuestoes} onNavigate={setTab}/>}
        {tab==="estudar"   && <EstudarScreen allQuestoes={allQuestoes} onSaveHistory={handleSave}/>}
        {tab==="ia"        && <IAScreen onSaveHistory={handleSave}/>}
        {tab==="abertos"   && <AbertosScreen/>}
        {tab==="concursos" && <ConcursosScreen/>}
        {tab==="stats"     && <StatsScreen statsData={statsData} allQuestoes={allQuestoes}/>}
      </div>
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:"#0c1525f0",backdropFilter:"blur(20px)",borderTop:"1px solid #1e293b",display:"flex"}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"11px 0 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:2,fontFamily:"inherit"}}>
            <span style={{fontSize:18}}>{t.icon}</span>
            <span style={{fontSize:9,fontWeight:700,letterSpacing:.5,color:tab===t.id?"#f59e0b":"#475569",textTransform:"uppercase"}}>{t.label}</span>
            {tab===t.id&&<div style={{width:3,height:3,borderRadius:99,background:"#f59e0b"}}/>}
          </button>
        ))}
      </div>
    </div>
  );
}
