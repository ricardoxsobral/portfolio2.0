import "./Projects.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import juliana from "../assets/juliana.png";
import chapet from "../assets/chapet.png";
import mojh from "../assets/mojh.png";
import retornocapital from "../assets/retorno-capital.png";
import nadinefesta from "../assets/nadine-festa.png";


import { EffectCoverflow, Pagination } from "swiper/modules";

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("Projects-scroll");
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
      <div className="Projects" id="Projects">
        <div className={`teste ${isVisible ? "fade-in" : ""}`}>
          <div className="container">
            <div className="row">
              <div className="col-12 text-projects">
                <div className="title-projects">
                  <h3>// MEUS PROJETOS</h3>
                </div>
                <div className="subtitle">
                  <h1>
                    Confira alguns dos meus{" "}
                    <span className="cor6">
                      projetos
                    </span>{" "}
                    que eu <span className="cor7">já realizei</span>...
                  </h1>
                </div>
              </div>
            </div>
          </div>
          <Swiper
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
            }}
            pagination={true}
            modules={[EffectCoverflow, Pagination]}
            className="mySwiper"
          >
          <SwiperSlide>
              <a href="https://mojh.com.br/" target="_blank" rel="noreferrer">
                <img id="Projects-scroll" src={mojh} />
              </a>
              <div className="infos">
                <h4>Mojh Cosméticos</h4>
                <div className="btns">
                  <a href="https://mojh.com.br/" target="_blank" rel="noreferrer">
                    <h5>Acessar</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <a href="https://retorno-capital.com/" target="_blank" rel="noreferrer">
                <img id="Projects-scroll" src={retornocapital} />
              </a>
              <div className="infos">
                <h4>Retorno Capital</h4>
                <div className="btns">
                  <a href="https://retorno-capital.com/" target="_blank" rel="noreferrer">
                    <h5>Acessar</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <a href="https://qrcode-album.vercel.app/" target="_blank" rel="noreferrer ">
                <img id="Projects-scroll" src={nadinefesta} />
              </a>
              <div className="infos">
                <h4>Álbum de Fotos</h4>
                <div className="btns">
                  <a href="https://qrcode-album.vercel.app/" target="_blank" rel="noreferrer">
                    <h5>Acessar</h5>
                  </a>
                  <a
                    href="https://github.com/ricardoxsobral/qrcode-album"
                    target="_blank"
                    rel="noreferrer"      
                  >
                    <h5>GitHub</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <a
                href="https://taori.com.br/cha-pet/"
                target="_blank"
                rel="noreferrer"
              >
                <img id="Projects-scroll" src={chapet} />
              </a>
              <div className="infos">
                <h4 >Landing Page - Chá-Pet</h4>
                <div className="btns">
                  <a
                    href="https://taori.com.br/cha-pet/"
                    target="_blank"
                    rel="noreferrer" 
                  >
                    <h5>Acessar</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <a
                href="https://julianafenix.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img id="Projects-scroll" src={juliana} />
              </a>
              <div className="infos">
                <h4>Site pessoal - Juliana Fênix</h4>
                <div className="btns">
                  <a
                    href="https://julianafenix.com/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h5>Acessar</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            {/*
            <SwiperSlide>
              <a href="https://secret-word-mauve-omega.vercel.app/" target="_blank" rel="noreferrer ">
                <img id="Projects-scroll" src={secret} />
              </a>
              <div className="infos">
                <h4>Secret Word</h4>
                <div className="btns">
                  <a href="https://secret-word-mauve-omega.vercel.app/" target="_blank" rel="noreferrer">
                    <h5>Acessar</h5>
                  </a>
                  <a
                    href="https://github.com/ricardoxsobral/secret-word"
                    target="_blank"
                    rel="noreferrer"      
                  >
                    <h5>GitHub</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <a
                href="https://open-weather-api-murex.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                <img id="Projects-scroll" src={tempo} />
              </a>
              <div className="infos">
                <h4>Weather API</h4>
                <div className="btns">
                  <a
                    href="https://open-weather-api-murex.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h5>Acessar</h5>
                  </a>
                  <a
                    href="https://github.com/ricardoxsobral/OpenWeatherAPI/tree/meu-novo-branch"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h5>GitHub</h5>
                  </a>
                </div>
              </div>
            </SwiperSlide>
            */}
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default Projects;
