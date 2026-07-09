import React from "react";
import "./PopularTours.css";

function PopularTours() {
  const tours = [
    {
      id: 1,
      category: "Автобусный тур",
      title: "Обзорная по Сочи (из Адлера)",
      duration: "6 часов",
      price: "618 ₽",
      description:
        "Приглашаем вас на экскурсию «Обзорная по Большому Сочи». Экскурсия начнётся с подъёма на гору Ахун.",
      bg: "https://i.ibb.co/rr4MfRr/image.png",
    },
    {
      id: 2,
      category: "Конный тур",
      title: "Конные прогулки",
      duration: "4 часа",
      price: "1 500 ₽",
      description:
        "Отправляйтесь в незабываемое путешествие по живописным местам и насладитесь природой.",
      bg: "https://i.ibb.co/8LL5KgNt/image.png",
    },
    {
      id: 3,
      category: "Экскурсия",
      title: "Тур к водопаду",
      duration: "5 часов",
      price: "1 800 ₽",
      description:
        "Увидите красивые водопады, горные пейзажи и проведёте день на свежем воздухе.",
      bg: "https://i.ibb.co/SwLtvcmB/image.png",
    },
  ];

  return (
    <section className="popular-tours">
      <div className="section-title">
        <h2>Популярные экскурсии</h2>
        <span className="see-all">Смотреть все</span>
      </div>

      <div className="tours-grid">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className="tour-card"
            style={{
              backgroundImage: `url(${tour.bg})`,
            }}
          >
            <div className="overlay"></div>

            <div className="card-content">
              <span className="card-tag">
                {tour.category}
              </span>

              <h3>{tour.title}</h3>

              <div className="card-info">
                <span>🕒 {tour.duration}</span>
                <span>💳 {tour.price}</span>
              </div>

              <p className="card-text">
                {tour.description}
              </p>

              <button className="btn-cyan">
                Подробнее
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularTours;