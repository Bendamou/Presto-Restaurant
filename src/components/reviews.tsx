"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    img: "/images/pizza1.webp",
    imageAlt: "Pizza artisanale préparée par Presto Berkane",
    name: "Youssef B.",
    rating: 5,
    text: ["La meilleure pizza à Berkane, sans aucun doute ! La pâte est incroyable et la livraison a pris moins de 35 minutes. C'est devenu notre rituel du week-end."],
  },
  {
    img: "/images/pizza2.webp",
    imageAlt: "Pizza généreuse de Presto Berkane",
    name: "Amina El M.",
    rating: 5,
    text: ["Des tacos généreux et bien garnis. On a commandé pour toute la famille vendredi soir, tout est arrivé bien chaud. Le livreur est toujours très poli !"],
  },
  {
    img: "/images/pizza3.webp",
    imageAlt: "Pizza cuite au feu de bois chez Presto Berkane",
    name: "Karim T.",
    rating: 5,
    text: ["Le rapport qualité-prix est excellent. Que ce soit pour les burgers ou les pizzas, Presto ne déçoit jamais. Je recommande vraiment la Diavola !"],
  },
  {
    img: "/images/pizza4.webp",
    imageAlt: "Pizza au feu de bois servie chez Presto Pizza Berkane",
    name: "AhMed Rayan",
    rating: 5,
    source: "Google Maps",
    text: [
      "Les pizzas au feu de bois sont vraiment délicieuses, avec une cuisson parfaite et un goût authentique. Le burger est exceptionnel, généreux et savoureux — les enfants ont adoré !",
      "À notre arrivée, petit bémol : il manquait les salades, alors que le comptoir était pourtant bien garni d’ingrédients. Quelques améliorations seraient les bienvenues concernant les chaises, les tables et la propreté générale.",
      "Concernant les fruits de mer, il serait préférable qu’ils soient bien cuits, assaisonnés avec des épices et frits dans de l’huile d’olive, pour un goût plus raffiné et authentique.",
      "Dans l’ensemble, une belle expérience culinaire, avec un vrai potentiel pour devenir une adresse incontournable si ces détails sont améliorés.",
    ],
  },
  {
    img: "/images/pizza5.webp",
    imageAlt: "Pizza généreuse cuite au feu de bois chez Presto Pizza Berkane",
    name: "Marcelin FALAISE",
    rating : 5,
    source: "Google Maps",
    text: [
      "Je recommande chaudement cette pizzeria au feu de bois à Berkane, c’est une vraie adresse coup de cœur !",
      "Dès l’entrée, l’ambiance est chaleureuse et accueillante, parfaite pour un dîner entre amis ou en famille. La pâte est fine, légèrement croustillante à l’extérieur tout en restant moelleuse à l’intérieur, signe d’une cuisson maîtrisée au four à bois. Le goût fumé donne vraiment tout son cachet à la pizza.",
      "Les ingrédients sont visiblement frais, généreusement répartis, et le mélange des saveurs est équilibré : la sauce tomate a du caractère, le fromage fond parfaitement, et les légumes ou viandes sont goûteux sans dominer le reste.",
      "Le service est rapide et attentif, même aux heures de pointe : on n’attend pas trop longtemps. Le personnel est sympathique, et on sent qu’ils ont à cœur de bien faire les choses.",
      "En résumé : pour qui aime les vraies pizzas au feu de bois, croustillantes, savoureuses et bien garnies, c’est l’adresse parfaite à Berkane. Je reviendrai sans hésiter.",
    ],
  },
  {
    img: "/images/pizza6.webp",
    imageAlt: "Pizza artisanale de Presto Pizza Berkane",
    name: "Khalid B.",
    source: "Google Maps",
    text: [
      "Allahouma barek, Pizza parfaite, hamburger excellent, prix très raisonnable ! Je conseille vivement !",
    ],
  },
  {
    img: "/images/pizza2.webp",
    imageAlt: "Pizza au fromage cuite au feu de bois chez Presto Pizza Berkane",
    name: "Chef Biologiqte",
    rating: 5,
    source: "Google Maps",
    scores: [
      { label: "Cuisine", value: 5 },
      { label: "Service", value: 5 },
      { label: "Ambiance", value: 5 },
    ],
    text: [
      "Une excellente adresse pour manger une pizza au feu de bois à Berkane. La pâte est bien cuite, croustillante sur les bords et moelleuse à l’intérieur, avec un délicieux goût de cuisson au feu de bois. Le fromage est généreux et bien gratiné. Une pizza de qualité à Berkane.",
    ],
  },
  {
    img: "/images/pizza1.webp",
    imageAlt: "Pizza miel de chèvre cuite au feu de bois chez Presto Berkane",
    name: "Karim",
    title: "Meilleure pizza à Berkane chez Presto",
    source: "TripAdvisor",
    text: [
      "J’ai mangé une excellente pizza au miel de chèvre à Berkane. La cuisson au feu de bois donne un goût vraiment délicieux, avec une pâte bien cuite et des saveurs parfaitement équilibrées. Une très bonne adresse, je la recommande !",
    ],
  },
] as const;

export function Reviews() {
  const [activeReview, setActiveReview] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const review = reviews[activeReview];

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % reviews.length);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToReview = (direction: number) => {
    setActiveReview(
      (current) => (current + direction + reviews.length) % reviews.length,
    );
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#0c0a09] px-4 pb-2 pt-14 sm:py-8 md:px-8"
    >
      <div
        className="mx-auto max-w-5xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <h2
          id="reviews-heading"
          className="text-center font-display text-5xl text-white md:text-left md:text-6xl"
        >
          AVIS <span className="text-amber-500">CLIENTS</span>
        </h2>

        <div
          className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#171513] shadow-2xl sm:mt-10"
          aria-live="polite"
        >
          <article
            key={review.name}
            className="animate-review-enter flex flex-col items-center gap-5 p-6 text-center sm:gap-6 sm:p-8 md:flex-row md:items-start md:p-12 md:text-left"
          >
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full shadow-[0_0_20px_rgba(245,158,11,0.2)] ring-4 ring-amber-500/40">
              <Image
                src={review.img}
                alt={review.imageAlt}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              {"rating" in review && (
                <div
                  className="mb-3 flex items-center justify-center gap-1 text-amber-500 md:justify-start"
                  aria-label={`${review.rating} étoiles sur 5`}
                >
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <h3 className="font-display text-2xl tracking-wide text-amber-500">
                  {review.name}
                </h3>
                {"source" in review && (
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    {review.source}
                  </span>
                )}
              </div>

              {"title" in review && (
                <p className="mt-3 font-display text-xl tracking-wide text-white sm:text-2xl">
                  {review.title}
                </p>
              )}

              <blockquote className="mt-3 space-y-3">
                {review.text.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-stone-300 sm:text-lg"
                  >
                    {index === 0 ? "« " : ""}
                    {paragraph}
                    {index === review.text.length - 1 ? " »" : ""}
                  </p>
                ))}
              </blockquote>

              {"scores" in review && (
                <dl className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                  {review.scores.map((score) => (
                    <div
                      key={score.label}
                      className="flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/[0.06] px-3 py-1.5"
                    >
                      <dt className="text-xs font-semibold text-stone-400">
                        {score.label}
                      </dt>
                      <dd className="text-xs font-bold text-amber-500">
                        {score.value}/5
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        </div>

        <div className="mt-6 flex items-center justify-center gap-5 sm:mt-8">
          <button
            type="button"
            aria-label="Avis précédent"
            onClick={() => goToReview(-1)}
            className="group grid h-12 w-12 place-items-center rounded-full border border-white/5 bg-[#171513] text-stone-400 transition-all hover:border-amber-500 hover:bg-amber-500 hover:text-black"
          >
            <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" />
          </button>

          <div className="flex gap-2" aria-hidden="true">
            {reviews.map((review, index) => (
              <span
                key={review.name}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeReview
                    ? "w-8 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                    : "w-2.5 bg-white/10"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Avis suivant"
            onClick={() => goToReview(1)}
            className="group grid h-12 w-12 place-items-center rounded-full border border-white/5 bg-[#171513] text-stone-400 transition-all hover:border-amber-500 hover:bg-amber-500 hover:text-black"
          >
            <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
