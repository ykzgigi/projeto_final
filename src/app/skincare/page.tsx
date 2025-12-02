'use client';

import './Skincare.css';
import { Link, Element } from "react-scroll";

export default function Skincare() {
  return (
    <section>
      <header>
        <div className="logo">
          <img src="../SkinCare/logoSkincare.png" alt="logoSkincare.png" />
        </div>

        <section className='tudo2'></section>

        <a href="/"><p>Home</p></a>
        <p className='skin'>SkinCare</p>
        <a href="/makeup"><p>MakeUp</p></a>
        <p>Dermatology</p>
        <p>Products</p>

        <div className="tracos">
          <img src="../Logos/tracos.png" alt="tracos.png" />
        </div>
      </header>

      <div className="painel">
        <img src="../SkinCare/logoS.png" alt="logoS.png" />
      </div>

      <section className='tudo2'>

      <div className="atalhos">
        <div className="atalho">
          <Link
            to="imagem"
            smooth={true}
            duration={600}
            offset={-70}
            className='cursor-pointer'
          >
            <img src="../SkinCare/atalho1.png" alt="atalho1.png" />
          </Link>
          <p>Moisturizer</p>
        </div>

        <div className="atalho">
          <Link
            to="imagem2"
            smooth={true}
            duration={600}
            offset={-70}
            className='cursor-pointer'
          >
            <img src="../SkinCare/atalho2.png" alt="atalho2.png" />
          </Link>
          <p>FacialCleansers</p>
        </div>


        
        <div className="atalho">
          <Link
            to="imagem3"
            smooth={true}
            duration={600}
            offset={-70}
            className='cursor-pointer'
          >
          <img src="../SkinCare/atalho3.png" alt="atalho3.png" />
          </Link>
          <p>Sunscreen</p>
        </div>
      </div>

      <div className='ariana'>
        <div className='titulo'>
          <h1>3 PASSOS ESSENCIAIS DO SKINCARE</h1>
        </div>
        <img src="../SkinCare/ariana.png" alt="ariana.png" />
      </div>

      <div className='hidratante' id='imagem'>
        <img src="../SkinCare/moisturizer.png" alt="moisturizer.png" />


        <div className='texto'>
          <hr />
          <Element name='moisturizer'>
            <h2>MOISTURIZER</h2>
          </Element>

          <p>
            Usar hidratante facial é essencial para manter a pele saudável e bonita.
            Ele cria uma camada protetora que evita o ressecamento, mantém a maciez e
            ajuda a prevenir o envelhecimento precoce. Além disso, protege contra poluição,
            sol e vento, fatores que podem danificar a pele no dia a dia.
          </p>
        </div>
      </div>

      <div className='texto2'>
        <p>
          Mas o mais importante é saber qual é o seu tipo de pele antes de escolher o
          produto: peles oleosas precisam de hidratantes leves, peles secas exigem
          fórmulas mais ricas, e peles sensíveis pedem opções suaves. Quando você usa o
          hidratante certo, a pele fica equilibrada, protegida e com um aspecto muito mais
          saudável e natural.
        </p>
      </div>

      <div className='procurados'>
        <h1>MOISTURIZERS MORE PROCURADOS</h1>
        <h2>por tipo de Skin</h2>
      </div>

      <div className='tituloM'>
        <h1>PELES OLEOSAS OU NORMAIS</h1>
        <h2>Neutrogena Hydro Boost Water Gel</h2>
      </div>

      <div className='neutro'>
        <div className='podruto1'>
          <img src="../SkinCare/neutro.png" alt="neutro.png" />
        </div>

        <div className='neutroTexto'>
          <p>
            O <strong> Hidratante Facial NEUTROGENA Hydro Boost Water Gel </strong> combina uma exclusiva textura
            ultraleve gel não oleosa, de rápida absorção e refrescante  com uma hidratação intensa de 48.
            Com Ácido Hialurônico, ajuda a restabelecer seus níveis saudáveis de água da pele e estimula a
            sua renovação, fortalecendo sua barreira natural.
            <br />
            <br />

            <strong> Indicação:</strong>  Indicado para todos os tipos de pele, <strong>inclusive para pele mais oleosas,</strong> pois possui
            uma textura water-gel super leve. Uso diário. Dermatologicamente testado.
            <br />
            <br />

            <strong> Embalagem:  </strong>Hidratante Facial NEUTROGENA Hydro Boost Water Gel está disponível na embalagem de 50 g.
          </p>
        </div>
      </div>
      <div className='neutroTexto2'>
        <p>
          <strong>Modo de usar:</strong> Aplicar com movimentos suaves sobre o rosto e pescoço previamente limpos.
          <br />
          <br />
          <strong>Precauções: </strong>Somente para uso externo. Não ingerir. Evite contato direto com os olhos.
          Caso isso aconteça enxaguar abundantemente. Se ocorrer irritação ou desconforto,
          descontinue o uso e consulte um médico. Conservar fora do alcance das crianças,
          em local fresco e seco. USO ADULTO.
        </p>
      </div>


      <div className='linha'>
        <hr />
      </div>


      <div className='tituloM'>
        <h1>PELES MAIS SECAS</h1>
        <h2>Bioderma Hydrabio - Sérum Facial Hidratante e Fortalecedor</h2>
      </div>

      <div className='neutro'>
        <div className='podruto1'>
          <img src="../SkinCare/podruto2.png" alt="podruto2.png" />
        </div>


        <div className='neutroTexto'>
          <p>
            <strong> O Bioderma Hydrabio</strong> é um Sérum hidratante fortalecedor para todos os tipos de pele, <strong> inclusive as oleosas.</strong>
            Bioderma Hydrabio proporciona um boost de hidratação e luminosidade para a pele. Ele restaura a capacidade natural
            de hidratação da pele, devolvendo a vitalidade, saúde e brilho que você deseja, possui uma fórmula exclusiva com a
            patente Aquageniu, Ácido Hialurônico, Xilitol e Glicerina, que juntos fortalecem e recuperam o conforto e
            luminosidade da sua pele de forma duradoura.
            <br />
            <br />
            Além disso, possui fórmula suave, com perfume delicado e alta tolerância, é livre de parabenos, álcool e corantes,
            e foi testada sob controle dermatológico. Experimente o poder do Sérum Bioderma Hydrabio e veja sua pele radiante
            e revitalizada.
          </p>
        </div>
      </div>

      <div className='neutroTexto2'>
        <p>
          <strong> Conselho de Aplicação: </strong>Para um efeito hidratante intenso, imediato e duradouro, Hydrabio Sérum pode ser
          usado uma ou duas vezes ao dia, sete dias por semana. Comece limpando sua pele com Hydrabio H2O. Aplicar
          Hydrabio Serum como primeiro passo de skincare após a limpeza.

          <br />
          <br />
          <strong> Ação / Resultado
            Aquagenium™: </strong> que ajuda a fortalecer a barreira da pele, auxilia na reativação do processo natural de
          hidratação da pele e estimula a circulação de água entre as células através da síntese de aquaporinas.
          <br /><br />

          <strong> Ácido hialurônico, Xilitol e Glicerina: </strong>três ativos hidratantes de referência compensam a deficiência
          de hidratação e favorecem a retenção de água na pele, mantendo a pele fortalecida, hidratada, firme, preenchida,
          resistente e radiante.
          Sua pele fica muito mais hidratada, luminosa e saudável. Também ganha toque suave e
          sensação duradoura de conforto extremo.
        </p>
      </div>


      <div className='linha'>
        <hr />
      </div>


      <div className='tituloM'>
        <h1>PELES MISTAS</h1>
        <h2>Shiseido Treatment Softener - Loção Hidratante Facial</h2>
      </div>

      <div className='neutro'>
        <div className='podruto1'>
          <img src="../SkinCare/podruto3.png" alt="podruto3.png" />
        </div>


        <div className='neutroTexto'>
          <p>
            <strong>Shiseido Treatment Softener</strong>
            Loção balanceadora para Pele Equilibrada, mista e oleosa. Shiseido Treatment Softener melhora
            a aparência da pele e retém a hidratação por até 24 horas. Ele refina a textura, combate os efeitos
            de ressecamento e deixa um aspecto radiante.
            <br />
            <br />
            A Loção Treatment Softener, da Shiseido, é um balanceador que equilibra a pele para receber os
            produtos da rotina de cuidados. Sua fórmula fortalece a proteção natural do rosto para prevenir
            o envelhecimento e a ação nociva dos agressores externos. Um elemento indispensável na rotina
            japonesa para aprimorar sua beleza natural.
          </p>
        </div>
      </div>

      <div className='neutroTexto2'>
        <p>
          <strong>Conselho de Aplicação</strong>
          Use de manhã e à noite depois de limpar a pele. Coloque 3 pumps da loção em um algodão e passe sobre o rosto.
          <br />
          <br />
          <strong>Ação / Resultado</strong>
          <br />
          <strong>InternalPowerResist: </strong>suaviza e fortalece a pele.
          <br />
          <strong> Extrato de Hamamélis: </strong>ativo antioxidante que protege do envelhecimento precoce.
          <br />
          <strong>Ácido Bio Hialurônico: </strong>proporciona uma hidratação prolongada.
          <br />
          <strong>Água Mineral Pura de Kirishima (Japão):</strong> auxilia no equilíbrio iônico da pele, o que melhora a
          absorção dos próximos passos de cuidado.
          <br />
          <strong>Extrato de Mukurossi:</strong> suaviza a aparência das linhas finas.
          <br />
          <strong>Extrato de Brightening Lempuyang:</strong> ajuda a uniformizar e refinar a textura da pele.
          <br />
          <strong>Theanine: </strong>melhora a irritação causada pelo excesso de oleosidade.
          <br />
          <strong>ImuCalm Compound:</strong> traz os ativos calmantes da rosa e lótus para relaxar os sentidos. e uma fragrância
          floral verde que evoca uma sensação de relaxamento e renovação de energia.
          <br />
          Sua pele fica equilibrada, hidratada, protegida e pronta para aproveitar o máximo dos seus produtos de cuidado facial.
        </p>
      </div>



      <div className='linha'>
        <hr />
      </div>


      <div className='tituloM'>
        <h1>PELE MADURA</h1>
        <h2>Bel Col Hialuderme 40+ - Fluido Hidratante Facial</h2>
      </div>

      <div className='neutro'>
        <div className='podruto1'>
          <img src="../SkinCare/podruto4.png" alt="podruto4.png" />
        </div>


        <div className='neutroTexto'>
          <p>
            Fluido hidratante facial para peles a partir de 40 anos. Bel Col Hialuderme 40+ suaviza os sinais da idade e
            promove efeito lifting, além de proteger contra a ação danosa de agentes agressores externos.
            <br />
            <br />
            O Fluido Hidratante Facial Bel Col Hialuderme 40+ foi criado especialmente para dar à pele
            madura tudo aquilo o que ela mais precisa: hidratação, firmeza, renovação, viço e jovialidade.
            Com Ácido Hialurônico vetorizado em Silício Orgânico na composição, o produto ajuda a minimizar
            rugas e linhas finas, melhora a elasticidade da região e ilumina na medida certa.
          </p>
        </div>
      </div>

      <div className='neutroTexto2'>
        <p>
          <strong> Conselho de Aplicação</strong>
          Depois de lavar e secar o rosto, coloque uma pequena porção de hidratante nas mãos. Em seguida,
          espalhe o produto por toda a face, sempre com movimentos gentis.
          <br />
          <br />
          <strong>Ação / Resultado: </strong>
          <strong>Ácido Hialurônico: </strong>tem a capacidade de reduz rugas, preencher linhas finas e recuperar o tônus da pele.
          <br />
          Pele completamente hidratada e revigorada, com viço estonteante e firmeza recuperada.
        </p>
      </div>


      <div className='facialCleansers'>
        <img src="../SkinCare/facialCleansers.png" alt="facialCleansers.png" />


        <div className='texto'>
          <hr />
          <Element name='facialCleansers' id='imagem2'>
            <h2>FACIAL CLEANSERS</h2>
          </Element>

          <p>
            Os facial cleansers (ou limpadores faciais) são fundamentais para manter a pele limpa, saudável
            e preparada para receber outros cuidados. Eles removem impurezas, oleosidade excessiva, poluição
            e restos de maquiagem que se acumulam ao longo do dia — tudo isso sem agredir a pele.
            <br />
            <br />
            Usar o cleanser certo ajuda a prevenir cravos, espinhas e o entupimento dos poros, além de
            deixar o rosto com uma sensação fresca e equilibrada.
          </p>
        </div>
      </div>

      <div className='texto2'>
        <p>
          Mas, assim como no hidratante, é importante conhecer o tipo de pele: peles oleosas pedem fórmulas
          que controlem o brilho; peles secas precisam de limpadores suaves e hidratantes; e peles sensíveis
          se beneficiam de produtos leves e sem fragrância.
          <br />
          <br />
          Quando você escolhe o cleanser ideal, a limpeza se torna o primeiro passo de uma rotina eficaz — preparando
          a pele para absorver melhor o hidratante e outros cuidados, e mantendo-a sempre radiante e saudável.
        </p>
      </div>









      <div className='procuradosB'>
        <h1>MAIS SEARCHED FACIAL CLEANSERS</h1>
      </div>

      <div className='neutro'>
        <div className='podrutoTexto'>

          <div className='tituloProd'>
            <h1>SKIN1004 MADAGASCAR TEA-TRICA ESPUMA DE LIMPEZA FACIAL</h1>
          </div>

          <p>
            A Skin1004 Madagascar Tea-Trica Espuma de Limpeza Facial BHA 125ml é descrita
            como uma espuma cremosa de limpeza projetada para esfoliar gentilmente a pele,
            deixando-a macia e limpa. Sua fórmula contém melaleuca (tea tree) e BHA (ácido salicílico),
            que trabalham juntos para desobstruir os poros e remover as células mortas que causam obstrução.
            O produto passou por testes completos para peles irritadas, indicando que é adequado para
            peles mais sensíveis com tendência à acne.
          </p>
        </div>


        <div className='podruto1'>
          <img src="../SkinCare/centella.png" alt="centella.png" />
        </div>
      </div>



      <div className='podrutoTexto2'>
        <p>
          Para utilizar, basta aplicar uma quantidade adequada do produto nas mãos molhadas e
          esfregar até criar uma espuma. Em seguida, massageie suavemente o rosto e enxágue com
          água morna. A lista de ingredientes destaca a presença de diversos agentes de limpeza
          e hidratação, como Água, Glicerina e Ácido Esteárico, além do principal ativo esfoliante,
          o Ácido Salicílico, presente na concentração de 0,45%. É importante tomar precauções ao
          usar o produto, sendo recomendado suspender o uso e consultar um médico em caso de irritações,
          e evitar a aplicação em feridas abertas ou dermatites.
        </p>

      </div>




      <div className='procuradosC'>
      </div>

      <div className='neutro'>

        <div className='podruto1'>
          <img src="../SkinCare/zero.png" alt="zero.png" />
        </div>

        <div className='podrutoTexto'>



          <div className='tituloProd'>
            <h1 className='banila'>BANILA CO CLEAN IT ZERO CLEANSING BALM PURIFYING MINI</h1>
          </div>

          <p>
            O Banila Co Clean It Zero Cleansing Balm Purifying Mini é a versão em bálsamo de limpeza
            identificada pela embalagem azul, especialmente desenvolvida para atender às necessidades
            de peles sensíveis. Este produto opera como uma solução demaquilante "tudo em um" (all-in-one),
            sendo altamente eficaz na remoção de maquiagem, inclusive à prova d'água, protetor solar e
            todas as impurezas acumuladas na pele em um único passo, eliminando a necessidade da dupla
            limpeza. Sua fórmula é hipoalergênica e frequentemente vegana, caracterizada por uma mistura
            de extratos de ervas calmantes e equilibradoras.
          </p>
        </div>
      </div>



      <div className='podrutoTexto2'>
        <p>
          Ao ser aplicado, o bálsamo possui uma textura que derrete suavemente ao entrar em contato com a pele,
          transformando-se em um óleo. Este processo de limpeza não compromete a hidratação natural da pele,
          ajudando a acalmar e diminuir a irritação, resultando em uma pele que se sente macia, suave e com
          o seu equilíbrio hídrico preservado.
        </p>

      </div>







      <div className='procuradosD'>
      </div>

      <div className='neutro'>
        <div className='podrutoTexto'>

          <div className='tituloProd2'>
            <h1>ANUA HEARTLEAF QUERCETINOL PORE DEEP CLEANSING FOAM</h1>
          </div>

          <p>
            O Anua Heartleaf Quercetinol Pore Deep Cleansing Foam é uma espuma de limpeza facial
            desenvolvida para proporcionar uma higienização profunda, sendo particularmente recomendada
            para peles oleosas, mistas e com tendência à acne, mas com uma formulação suave o suficiente
            para acalmar peles sensíveis. O principal diferencial do produto é a sua concentração de
            extrato de Heartleaf (Houttuynia Cordata), um ingrediente chave coreano conhecido por suas
            poderosas propriedades calmantes e anti-inflamatórias. Esta ação é reforçada pelo Quercetinol
            e o Pó de Heartleaf, que juntos ajudam a suavizar a pele irritada e a realizar uma esfoliação delicada.
          </p>
        </div>


        <div className='podruto1'>
          <img src="../SkinCare/anua.png" alt="anua.png" />
        </div>
      </div>



      <div className='podrutoTexto2'>
        <p>
          Para garantir a limpeza eficaz dos poros e o controle de problemas como cravos e oleosidade,
          a fórmula inclui 0,5% de BHA (Ácido Salicílico), um esfoliante químico que penetra nos poros
          para remover células mortas e impurezas, e o complexo Anti-Sebum P, que regula a produção
          de sebo. Apesar do foco na limpeza profunda e no controle da oleosidade, o produto evita o
          ressecamento da pele, pois é enriquecido com Ácido Hialurônico Triplo que retém a umidade.
          O resultado é uma limpeza que purifica profundamente os poros, melhora a textura da pele e
          deixa uma sensação de frescor e hidratação.
        </p>

      </div>







      <div className='procuradosE'>
      </div>

      <div className='neutro'>

        <div className='podruto1'>
          <img src="../SkinCare/arencia.png" alt="arencia.png" />
        </div>

        <div className='podrutoTexto'>



          <div className='tituloProd3'>
            <h1>ARENCIA PORE MELT MOCHI CLEANSING OIL</h1>
          </div>

          <p>
            Arencia Pore Melt Mochi Cleansing Oil e um óleo de limpeza premium desenvolvido para dissolver impurezas,
            maquiagem e excesso de oleosidade sem agredir a pele. Enriquecido com Cica (Centella Asiatica), Vitamina E
            e extrato de arroz, este produto combina o melhor da ciência e da natureza para purificar os poros e restaurar
            o equilíbrio natural da pele.
            Com textura leve e sedosa, o óleo se transforma em uma emulsão suave ao entrar em contato com a água,
            removendo até mesmo resíduos à prova d’água enquanto mantém a hidratação essencial. Seu uso regular
            promove uma aparência mais luminosa, macia e uniforme — como a textura delicada do mochi que inspirou
            sua criação.
          </p>
        </div>
      </div>






      <div className="protetor_solar">
        <hr />
        <p>PROTETOR SOLAR, O MAIS MAIS</p>
        <hr />
      </div>

      <div className="protetor" id='imagem3'>
        <div className="testou">
          <h1>SUNSCREEN</h1>
          <p>O protetor solar é a defesa essencial e mais importante contra o envelhecimento precoce e o câncer de pele. Sua principal função é proteger contra os raios UVB (queimaduras) e UVA (responsáveis por rugas e manchas). O uso diário é fundamental para preservar a juventude da pele, prevenir o surgimento de manchas e manter a barreira cutânea saudável, devendo ser aplicado todos os dias, independentemente do clima.</p>
        </div>
        <div className="girl">
          <img src="../SkinCare/coreanGirl.png" alt="" />
        </div>

      </div>

      <div className="mais">
        <h1>OS MAIS MELHORES</h1>
      </div>

      <div className="protetores">
        <div className="protetor1">
          <img src="../SkinCare/protetor1.png" alt="" />
          <p>
            <strong>Público Alvo:</strong> Ideal para peles mistas e oleosas.
            <br />
            <strong>Proteção Solar:</strong> FPS 60 (Muito Alta Proteção) contra raios UVA/UVB.
            <br />
            <strong>Efeito na Pele:</strong> Controle de Oleosidade e Efeito Matte instantâneo e duradouro.
            <br />
            <strong>Textura:</strong> Ultraleve, Oil-Free, de rápida absorção e não pegajosa.
            <br />
            <strong>Fórmula:</strong> Não comedogênica (não obstrui os poros).
            <br />
            <strong>Ação Adicional:</strong> Contém Licochalcona A (antioxidante) que protege contra a Luz Visível e a poluição, prevenindo o envelhecimento.
            <br />
            <strong>Uso:</strong> Perfeito para uso diário, inclusive sob a maquiagem, e é resistente à água.
          </p>
        </div>

        <div className="protetor2">
          <img src="../SkinCare/protetor2.png" alt="" />
          <p>
            <strong>Nome:</strong> Creamy Skincare Watery Lotion FPS 60 - Protetor Solar Facial.
            <br />
            <strong>Proteção:</strong> FPS 60 e PPD 25 (Muito Alta Proteção UVA/UVB).
            <br />
            <strong>Textura:</strong> "Watery Lotion" (loção aquosa) ultraleve, fluida e de rápida absorção.
            <br />
            <strong>Acabamento:</strong> Toque Seco e Efeito Matte, sem deixar resíduos brancos.
            <br />
            <strong>Tipos de Pele:</strong> Indicado para todos os tipos de pele, inclusive as oleosas e sensíveis.
            <br />
            <strong>Ativo Chave:</strong> Contém HYPSKIN®, um ativo calmante e antioxidante que uniformiza o tom e fortalece a barreira cutânea.
          </p>
        </div>
      </div>


      <div className="TalkToUs">
        <div className="jenni">
          <img src="../MakeUp/jennie.png" alt="" />
        </div>
        <div className="talk">
          <h1>Talk to Us</h1>
          <h2>Nossos contacts</h2>
          <h2><u>lumagi.suporte@gmail.com</u></h2>
          <div className="insta">
            <img src="../SkinCare/insta2.png" alt="" />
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

    </section>
  )
}