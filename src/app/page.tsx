export default function Home() {
  return (
    <section>
      <header>
        <div className="Logo">
          <img src="../Logos/inicialLogo.png" alt="inicialLogo.png" />
        </div>

        <p className="h">Home</p>
        <a href="/skincare"><p>SkinCare</p></a>
        <a href="/makeup"><p>MakeUp</p></a>
        <a href="/login1"><p>Dermatology & Products</p></a>

        <div className="tracos">
        <img src="../Logos/tracos.png" alt="tracos.png" />
        </div>
      </header>

      <div className="Painel">
      <img src="../Inicial/logoInicial.png" alt="logoInicial.png" />
      </div>

      <div className="Atalhos">

        <div className="SkinCare">
          <a href="/skincare"><img src="../Inicial/atalhoSkincare.png" alt="atalhoSkincare.png" /></a>
          <h2>SkinCare</h2>
        </div>

        <div className="Makeup">
          <h2>Makeup</h2>
          <a href="/makeup"><img src="../Inicial/atalhoMakeup.png" alt="atalhoMakeup.png" /></a>
        </div>
      </div>

      <section>

        <div className="Protetor_Solar">
          <img src="../Inicial/protetorSolar.png" alt="protetorSolar.png" />
          <div className="texto">
            <h1>ABOUT PROTETOR SOLAR</h1>
          <p>
            O protetor solar é essencial diariamente para
            proteger a pele dos raios UV e da luz visível,
            sendo a principal defesa contra o câncer de pele 
            e o fotoenvelhecimento. Ele previne rugas,
            flacidez e manchas como o melasma, exigindo reaplicação 
            regular para garantir a saúde e a juventude da pele.
            </p>
          </div>
        </div>

        <div className="Hidratacao">
          <div className="texto">
          <h1>ABOUT HIDRATION</h1>

          <p>
            A hidratação diária é essencial para todos os tipos de pele, 
            pois fortalece a barreira cutânea, prevenindo o ressecamento, 
            a irritação e a descamação. Ela mantém a pele com viço, 
            maciez e luminosidade, além de ser fundamental para prevenir o 
            envelhecimento precoce (suavizando linhas finas) e ajudar a equilibrar 
            a produção de óleo em peles oleosas, garantindo a saúde e proteção da 
            pele contra agressões externas.
            </p>
            </div>

            <img src="../Inicial/Hidratacao.png" alt="Hidratacao.png" />
        </div>
      </section>

      <section>

        <div className="Titulo">
        <h1>Tipos de Skin</h1>
        </div>


        <div className="Pele1">
          <div className="Rosto1">
          <img src="../Inicial/peleSeca.png" alt="peleSeca.png" />
          </div>
          <div className="texto1">
          <h2>PELE SECA</h2>
          <p>
            A pele seca é um tipo de pele com pouca produção de óleo (sebo),
             resultando em uma barreira cutânea fraca e dificuldade em reter água.
              Suas características incluem aspereza, falta de viço, descamação e 
              sensibilidade. Os cuidados essenciais consistem em limpeza suave e, 
              principalmente, hidratação intensa com produtos ricos em óleos e ativos 
              umectantes para nutrir a pele, além do uso diário de protetor solar para 
              prevenir o agravamento do ressecamento e da irritação.
              </p>
              </div>
        </div>

        <div className="Pele2">
          <div className="texto2">
          <h2>PELE OLEOSA</h2>
          <p>
            A pele oleosa é caracterizada pela produção excessiva de sebo, 
            manifestando-se como brilho intenso, poros dilatados e alta propensão a 
            cravos e espinhas. Os cuidados essenciais visam controlar o excesso de óleo 
            sem ressecar a pele (para evitar o "efeito rebote"), incluindo limpeza suave 
            (duas vezes ao dia), hidratação com produtos oil-free e efeito matte, e o uso 
            obrigatório de protetor solar com toque seco.
            </p>
            </div>
            <div className="Rosto2">
            <img src="../Inicial/peleOleosa.png" alt="peleOleosa.png" />
            </div>
        </div>

        <div className="Pele1">
          <div className="Rosto1">
          <img src="../Inicial/peleMista.png" alt="peleMista.png" />
          </div>
          <div className="texto1">
          <h2>PELE MISTA</h2>
          <p>
            A pele mista é o tipo de pele mais comum, caracterizada pela combinação de 
            áreas com necessidades opostas: a Zona T (testa, nariz e queixo) é oleosa, 
            apresentando brilho e poros dilatados, enquanto as bochechas e extremidades são 
            normais ou secas. O principal desafio é equilibrar essas duas condições, o que é
            feito por meio de uma rotina de cuidados que inclui limpeza suave e equilibrante, 
            hidratação leve (oil-free) em todo o rosto e o uso diário de protetor solar com 
            toque seco, visando controlar o excesso de sebo na Zona T sem ressecar as demais 
            áreas.
             </p>
             </div>
        </div>

        <div className="Pele2">
          <div className="texto2">
          <h2>PELE "NORMAL"</h2>
          <p>
            A pele normal (eudérmica) é o tipo de pele ideal, caracterizada pelo equilíbrio
             perfeito entre a produção de óleo e a hidratação. Possui textura suave e 
             aveludada, poros finos e pouco visíveis, e um viço natural, sendo pouco 
             propensa a problemas como acne ou irritação. Os cuidados se concentram em 
             manter esse equilíbrio através de limpeza e hidratação suaves, e o uso diário 
             de protetor solar para prevenir a perda de suas características saudáveis.
             </p>
             </div>
             <div className="Rosto2">
             <img src="../Inicial/peleNormal.png" alt="peleNormal.png" />
             </div>
        </div>



        <div className="Pele1">
          <div className="Rosto1">
          <img src="../Inicial/peleMadura.png" alt="peleMadura.png" />
          </div>
          <div className="texto1">
          <h2>PELE MADURA</h2>
          <p>
            A pele madura é o resultado do envelhecimento natural, caracterizada por 
            flacidez, perda de elasticidade, ressecamento, perda de viço, rugas e manchas. 
            Os cuidados prioritários são hidratação profunda (com ativos como Ácido 
            Hialurônico), o uso de antioxidantes e ativos anti-idade (como Vitamina C e 
            Retinol) para estimular o colágeno, e a proteção solar diária para prevenir o 
            fotoenvelhecimento e manter a saúde e vitalidade da pele.
            </p>
            </div>
        </div>

      
      </section>

      <div className="TalkToUs">
        <div className="jenni">
          <img src="../MakeUp/jennie.png" alt="" />
        </div>
        <div className="talk">
          <h1>Talk to Us</h1>
          <h2>Nossos contacts</h2>
          <h2><u>lumagi.suporte@gmail.com</u></h2>
          <div className="insta">
            <img src="../Inicial/insta3.png" alt="" />
            <h2>coraboradores</h2>
          </div>
          <a href=""><h2>@ykzgigi</h2></a>
          <a href=""><h2>@am.mjf</h2></a>
          <a href=""><h2>@luscszz</h2></a>

          <h2 id="whatts">talk to us no whatsapp</h2>
          <h2>+55 (15) 9974-2985</h2>

        </div>
      </div>

    </section>
  )
}