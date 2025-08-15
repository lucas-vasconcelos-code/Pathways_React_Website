import logo from "./logo.svg";
import "./App.css";
import NavBar from "./components/NavBar";
import Card from "./components/Card";
import React, { useEffect } from "react";

function App() {
  // State variables

  const knowMoreAbtService = (btnEl) => {
    const parent = btnEl.target.parentNode;
    const hiddenText = parent.querySelector(".hiddenText");
    if (hiddenText.classList.contains("hidden")) {
      hiddenText.classList.replace("hidden", "visible");
    } else {
      hiddenText.classList.replace("visible", "hidden");
    }
  };

  return (
    <div className="App">
      {/* Nav Bar with the logo to the left, and the links to other pages on the right */}
      <NavBar />
      <header id="hero-wrapper">
        {/** This will take 100 of the view port and the user will scroll down */}

        <h1>Domine o Inglês. </h1>
        <h1>Desbloqueie seu Futuro</h1>
        <a
          className="btn"
          href="https://calendly.com/manoellucasv/pathways-tutoring-first-class"
          target="_blank"
        >
          Marque sua primeira aula grátis agora
        </a>
      </header>
      {/* 
        Key Benefits Section with each of following having (icon + heading + short text)
          Focado em Brasileiros - Aulas projetadas para falantes de português.
          Resultados Comprovados - Progresso visível em questão de semanas
          Horários Flexíveis - Aprenda no seu ritmo, de qualquer lugar
          Integração Cultural - Inglês para situações reais nos EUA
      */}
      <div id="key-benefits-wrapper">
        <h2>Nosso Diferencial</h2>
        <div className="card-group">
          <Card
            icon="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2bf3899e-48a5-412e-95c6-fe219464eb57/d4755e4-74c4786d-2be2-4fea-a799-f514b2d76692.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzJiZjM4OTllLTQ4YTUtNDEyZS05NWM2LWZlMjE5NDY0ZWI1N1wvZDQ3NTVlNC03NGM0Nzg2ZC0yYmUyLTRmZWEtYTc5OS1mNTE0YjJkNzY2OTIuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.bIuJ2FL9ebXTnJy5s2JQpluKRWIzZoSTqLNbEAKHItQ"
            title="Focado em Brasileiros"
            message="Aulas projetadas para falantes de português."
          />
          <Card
            icon="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZz_LxP-dWGYcNm0SksmLy5eJ4r_wvqGICHQ&s"
            title="Resultados Comprovados"
            message="Progresso visível em questão de semanas"
          />
        </div>
        <div className="card-group">
          <Card
            icon="https://images.pexels.com/photos/552774/pexels-photo-552774.jpeg"
            title="Horários Flexíveis"
            message="Aprenda no seu ritmo, de qualquer lugar"
          />
          <Card
            icon="https://virguezlaw.com/wp-content/uploads/2023/06/immigration-cultural-impact-on-the-USA-transformative-blend.jpg"
            title="Integração Cultural"
            message="Inglês para situações reais nos EUA"
          />
        </div>
      </div>

      <div id="parallex1" className="parallex"></div>

      {/* 
      Our Services section
            Grade ou rolagem horizontal com Iniciante, Intermediário, Avançado, Preparatório para Provas
            Cada cartão: Título + breve descrição + link "Saiba Mais"
            Manter altura e espaçamento consistentes para um visual limpo
      */}

      <div id="services-wrapper">
        <h2>Nossos Serviços</h2>
        <div className="card-group">
          <Card
            title="Desafio Inglês em 8"
            message="O desafio que vai transformar seu inglês – e sua vida – em apenas 8 semanas. Está pronto para provar que você consegue?"
            btnContent="Saiba Mais"
            btnFunction={(e) => knowMoreAbtService(e)}
            hiddenText="Em apenas 8 semanas, você vai transformar seu inglês — saindo do básico e conquistando a confiança para se comunicar de verdade no dia a dia. Aulas práticas, focadas em brasileiros, para você falar com segurança, entender conversas e abrir novas oportunidades. Sem enrolação, sem métodos complicados — apenas resultados reais."
          />
          <Card
            title="Pathway Launch"
            message="Comece sua jornada no inglês com lições essenciais e prática guiada. Ideal para iniciantes prontos para dar o primeiro passo."
            btnContent="Saiba Mais"
            btnFunction={(e) => knowMoreAbtService(e)}
            hiddenText="Comece sua jornada no inglês com confiança e motivação.
          Este plano foi feito para quem quer dar os primeiros passos sem complicação. Você terá acesso a lições essenciais, exercícios guiados e prática estruturada, garantindo que cada avanço seja concreto. Com o Pathway Launch, você vai se sentir seguro, desenvolver a base certa e ganhar confiança para se comunicar desde o início. Ideal para iniciantes que querem resultados rápidos e mensuráveis, sem se perder no excesso de conteúdo."
          />
          <Card
            title="Pathway Pro"
            hiddenText="Acelere seu inglês e evolua de forma consistente e estratégica.
          O Pathway Pro é para quem já começou a aprender e quer dar um salto de qualidade. Com aulas estruturadas, feedback personalizado e prática aplicada, você vai aprimorar sua pronúncia, vocabulário e compreensão de forma rápida e eficaz. Cada semana é planejada para que você perceba evolução real, aumentando sua confiança para situações do dia a dia, trabalho ou estudo. Este plano é perfeito para quem busca crescimento rápido e consistente, com suporte constante e orientação profissional."
            btnContent="Saiba Mais"
            btnFunction={(e) => knowMoreAbtService(e)}
            message="Acelere suas habilidades com aulas estruturadas, feedback personalizado e prática no mundo real. Perfeito para quem quer evoluir rapidamente."
          />
          <Card
            title="Pathway Premium"
            message="Alcance a maestria com aulas avançadas, coaching individual e recursos exclusivos. Para quem busca fluência completa e resultados duradouros"
            btnContent="Saiba Mais"
            btnFunction={(e) => knowMoreAbtService(e)}
            hiddenText="Transforme seu inglês e alcance a fluência que sempre sonhou.
          O Pathway Premium é o plano mais completo e exclusivo. Além de todas as lições avançadas, você terá coaching individual, acesso a materiais exclusivos e acompanhamento próximo do seu progresso. Este plano é ideal para quem deseja dominar o inglês de forma completa, seja para carreira, estudos ou oportunidades internacionais. Cada detalhe é pensado para acelerar seu aprendizado, manter você motivado e garantir resultados duradouros. Com o Pathway Premium, você não está apenas estudando inglês: você está construindo uma vantagem que vai transformar sua vida."
          />
        </div>
      </div>

      {/* Parallex */}
      <div id="parallex2" className="parallex" />

      {/* 
        TODO: Depoimento / Prova Social
          Cabeçalho: "Veja o que nossos alunos dizem"
          2-3 cartões de depoimento com foto, nome e citação curta
          Incluir estrelas de avaliação se possível
          Opcional: Carrossel para rolar mais depoimentos
      */}

      {/* 
        Sobre Você / História da Marca
          Esquerda: Foto sua (profissional e amigável)
          Direita: História da Pathways English Tutoring, missão e filosofia de ensino
          Opcional: Linha do tempo com sua experiência
      */}
      <div id="about-wrapper">
        <h2>Sobre Nós</h2>
        <div className="history-container">
          <img src="/Vasconcelos-01.jpg" alt="Our CEO" />
          <p>
            A Pathways English Tutoring nasceu com a missão de ajudar
            brasileiros a aprender inglês de forma prática, eficaz e
            personalizada. Fundada por um educador apaixonado por ensino de
            idiomas, nossa filosofia é simples: cada aluno é único, e cada aula
            deve ser adaptada às suas necessidades e objetivos. Desde as
            primeiras palavras até a fluência completa, guiamos nossos alunos
            passo a passo, combinando conversação do dia a dia, exercícios
            aplicáveis e acompanhamento dedicado. Nosso compromisso é
            transformar o aprendizado em algo motivador, acessível e realmente
            transformador.
          </p>
        </div>
      </div>

      {/* 
        TODO: Seção de Captura de Leads (Lead Magnet) 
          Caixa ou cartão em cor clara com: 
            Título: "Ainda não está pronto? Baixe nosso Guia Gratuito de Aprendizado de Inglês"
            Lista curta de benefícios 
            Campo de e-mail + botão "Quero o Guia"
      */}

      {/* <div className="lead-magnet-wrapper">
        <Card
          title="Ainda não está pronto? Baixe nosso Guia Gratuito de Aprendizado de Inglês"
          list={[
            "Aprenda mais rápido – Técnicas simples que aceleram seu aprendizado e melhoram sua memória.",
            "Fale com confiança – Estratégias para perder o medo de errar e se comunicar de forma clara.",
            "Estude de forma inteligente – Métodos testados para aprender inglês no seu ritmo, sem desperdiçar tempo.",
          ]}
        />
        <form>
          <label for="email">Email: </label>
          <input type="text" name="email" id="email"></input>
          <button type="submit" className="btn">
            Quero o Guia
          </button>
        </form>
      </div> */}
      {/* 
        Chamada Final para Ação (CTA)
          Título grande e centralizado -> "Dê o Primeiro Passo para a Fluência em Inglês"
          Botão CTA: "Agendar Aula Gratuita"
          Texto de apoio pequeno: "Sem pagamento. Sessão de 30 minutos."
      */}

      <div className="last-cta">
        <h1>Dê o Primeiro Passo para a Fluência em Inglês</h1>
        <a
          className="btn"
          href="https://calendly.com/manoellucasv/pathways-tutoring-first-class"
          target="_blank"
        >
          Agendar Aula Gratuita
        </a>
        <p>Sem Pagamento. Sem Pressão. Apenas Progresso.</p>
      </div>

      {/* 
       TODO: Footer
        Esquerda: Logo + slogan curto
        Meio: Links rápido (Início, Sobre, Programas, Depoimentos, Contato)
        Direita: Informações de contato + ícones de redes sociais 
        Base: Copyright
       */}
    </div>
  );
}

export default App;
