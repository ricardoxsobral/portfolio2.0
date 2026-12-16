import "./Sobre.css";
import { useEffect, useState } from "react";
import sobre from "../assets/sobre.png";
import ricardo2 from "../assets/EuRicardo2.png";
import resume from "../assets/ricardo-curriculoPTBR.pdf";

function Sobre() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("Sobre-scroll");
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        setIsVisible(elementTop < window.innerHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="Sobre" id="Sobre">
        <div className="container">
          <div className={`row teste ${isVisible ? "fade-in" : ""}`}>
            <div className="col-sm-12 col-md-12 col-lg-6 imgs">
              <img src={sobre} className="img-sobre"></img>
              <img src={ricardo2} className="img-sobre ricardo"></img>
            </div>
            <div className="col-sm-12 col-md-12 col-lg-6 text-sobre">
              <div className="title-sobre">
                <h3>// SOBRE MIM</h3>
              </div>
              <div className="subtitle">
                <h3>
                  <span className="cor6">Transformo ideias</span>{" "}
                  em experiências digitais que conectam{" "}
                  <span className="cor7">
                    negócios e pessoas.
                  </span>
                </h3>
              </div>
              <div className="text cor8">
                <p id="Sobre-scroll">
                  Olá! Sou Ricardo, desenvolvedor web apaixonado por tecnologia, design e pela criação de soluções digitais.
                </p>
                <p>
                  Trabalho desenvolvendo sites, landing pages e experiências web que unem visual atraente, boa usabilidade e tecnologia. Meu objetivo é ajudar empresas e profissionais a fortalecerem sua presença digital, apresentarem seus serviços e conquistarem novas oportunidades através da internet.
                </p>
                <p>
                  Tenho experiência com desenvolvimento Front-end e tecnologias como React, JavaScript, TypeScript e WordPress, sempre buscando criar projetos responsivos, funcionais e alinhados às necessidades de cada negócio.
                </p>
                <p className="cor7">
                  Mais do que escrever código, quero entender seu projeto e transformar sua ideia em algo que gere resultados.
                </p>
                <p>
                  Vamos tirar sua ideia do papel?
                </p>
              </div>
              <div className="curriculo">
                <a href={resume} download="Curriculo-Ricardo">
                  <h1>DOWNLOAD CV</h1>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sobre;
