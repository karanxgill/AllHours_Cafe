import { useEffect, useState } from "react";
import { apiFetch } from "./api.js";

type HomeHighlight = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
};

type HomeGroup = {
  section: string;
  items: HomeHighlight[];
};

const fallbackHighlights: HomeGroup[] = [
  {
    section: "Breakfast",
    items: [
      {
        id: 1,
        title: "Avocado Toast",
        description: "Fresh avocado on artisanal bread",
        imageUrl: "/images/Items/breakfast/avocado-toast.jpg",
      },
      {
        id: 2,
        title: "Breakfast Burrito",
        description: "Eggs, cheese, and fresh vegetables",
        imageUrl: "/images/Items/breakfast/breakfast-burrito.jpg",
      },
      {
        id: 3,
        title: "Fluffy Pancakes",
        description: "Served with maple syrup and butter",
        imageUrl: "/images/Items/breakfast/fluffy-pancake.jpg",
      },
    ],
  },
  {
    section: "Beverages",
    items: [
      {
        id: 4,
        title: "Fresh Coffee",
        description: "Premium roasted coffee",
        imageUrl: "/images/coffee.jpg",
      },
    ],
  },
];

export function HomePage() {
  const [groups, setGroups] = useState(fallbackHighlights);

  useEffect(() => {
    apiFetch("/api/v1/home")
      .then(async (response) => {
        if (!response.ok) return;

        const body = (await response.json()) as { highlights?: HomeGroup[] };
        if (body.highlights?.length) setGroups(body.highlights);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      ".animate-on-scroll:not(.animated)",
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("animated"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          const delay = Number(element.dataset.delay || 0);
          window.setTimeout(() => element.classList.add("animated"), delay);
          observer.unobserve(element);
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [groups]);

  return (
    <>
      <section id="hero" aria-label="All Hours Cafe" />

      <section id="features">
        <div className="container">
          <SectionHeading
            title="Why Choose Us"
            subtitle="We offer the best cafe experience in town"
          />
          <div className="features-container">
            <div className="features-grid">
              <Feature icon="fa-clock" title="24/7 Service">
                We're always open to serve you delicious food and beverages, no
                matter what time of day or night.
              </Feature>
              <Feature icon="fa-coffee" title="Premium Coffee">
                Enjoy our selection of premium coffee beans sourced from the
                finest coffee regions around the world.
              </Feature>
              <Feature icon="fa-utensils" title="Delicious Food">
                Our menu features a variety of delicious dishes made with fresh,
                locally-sourced ingredients.
              </Feature>
              <Feature icon="fa-wifi" title="Free Wi-Fi">
                Stay connected with our high-speed internet while enjoying your
                favorite coffee and food.
              </Feature>
            </div>
          </div>
        </div>
      </section>

      <section id="menu-preview">
        <div className="container">
          <SectionHeading
            title="Our Menu Highlights"
            subtitle="Explore our delicious offerings"
          />
          <div className="menu-categories">
            {groups.map((group, index) => (
              <div
                className="menu-category animate-on-scroll"
                data-animation="fade-up"
                data-delay={index * 200}
                key={group.section}
              >
                <h3>{group.section}</h3>
                <div className="menu-items">
                  {group.items.map((item) => (
                    <div
                      className={`menu-item${item.title === "Fresh Coffee" ? " fresh-coffee" : ""}`}
                      key={item.id}
                    >
                      <a href="/menu">
                        <img
                          src={item.imageUrl || "/images/Items/placeholder.jpg"}
                          alt={item.title}
                          loading="lazy"
                        />
                        <div className="item-info">
                          <h4>{item.title}</h4>
                          <p>{item.description}</p>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="view-menu-button animate-on-scroll" data-animation="fade-up">
            <a href="/menu" className="btn-primary">View Full Menu</a>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text animate-on-scroll" data-animation="fade-right">
              <div
                className="about-title-wrapper animate-on-scroll"
                data-animation="fade-up"
                data-delay="200"
              >
                <h2 className="about-title">Our Story</h2>
              </div>
              <p className="lead animate-on-scroll" data-animation="fade-up" data-delay="400">
                Your perfect destination for great coffee, delicious food, and a
                welcoming atmosphere.
              </p>
              <div className="about-paragraph animate-on-scroll" data-animation="fade-up" data-delay="600">
                <p>
                  Founded in 2020, AllHoursCafe has quickly become a favorite
                  spot for locals and visitors alike. We take pride in serving
                  the finest coffee and fresh, locally-sourced food in a
                  comfortable environment perfect for work, meetings, or casual
                  gatherings.
                </p>
              </div>
              <div className="about-paragraph animate-on-scroll" data-animation="fade-up" data-delay="800">
                <p>
                  Our team of passionate baristas and chefs work tirelessly to
                  ensure that every cup of coffee and every dish that leaves our
                  kitchen meets our high standards of quality and taste.
                </p>
              </div>
              <a
                href="/about"
                className="btn-link animate-on-scroll"
                data-animation="fade-up"
                data-delay="1000"
              >
                Learn more about us{" "}
                <i className="fas fa-arrow-right" aria-hidden="true" />
              </a>
            </div>
            <div className="about-image animate-on-scroll" data-animation="fade-left">
              <img
                src="/images/cook.jpeg"
                alt="Our chef"
                className="animated"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="reservation-cta">
        <div className="container">
          <div className="reservation-content">
            <h2>Reserve Your Table Today</h2>
            <p>
              Experience the perfect dining atmosphere at AllHoursCafe. Skip the
              wait and secure your spot with our easy online reservation system.
            </p>
            <div className="reservation-features">
              <ReservationFeature icon="fa-calendar-check" title="Easy Booking">
                Simple online process, book in seconds
              </ReservationFeature>
              <ReservationFeature icon="fa-clock" title="Flexible Hours">
                Morning to late night availability
              </ReservationFeature>
              <ReservationFeature icon="fa-users" title="Group Friendly">
                Accommodations for parties of all sizes
              </ReservationFeature>
            </div>
            <a href="/reservations" className="cta-button primary">
              Reserve Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="section-header animate-on-scroll" data-animation="fade-down">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function Feature({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: string;
}) {
  return (
    <div className="feature-card animate-on-scroll" data-animation="fade-up">
      <div className="feature-icon">
        <i className={`fas ${icon}`} aria-hidden="true" />
      </div>
      <div className="feature-content">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
      <div className="feature-hover-effect" />
    </div>
  );
}

function ReservationFeature({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: string;
}) {
  return (
    <div className="reservation-feature">
      <i className={`fas ${icon}`} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
