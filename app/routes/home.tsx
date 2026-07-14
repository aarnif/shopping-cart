import type { Route } from "./+types/home";
import type { FeaturedArtwork } from "../types";
import { featuredArtworks } from "../services/artworkService";
import { toPlainText } from "../helpers";
import { useRef, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router";
import {
  MdImageSearch,
  MdEuro,
  MdLocalShipping,
  MdChevronLeft,
} from "react-icons/md";

export const loader = async () => {
  const featuredArt = await featuredArtworks();
  return { featuredArt };
};

const HeroContent = ({ carouselArt }: { carouselArt: FeaturedArtwork[] }) => {
  const carouselRef = useRef<HTMLUListElement>(null);
  const middleItemRef = useRef<HTMLLIElement>(null);

  useLayoutEffect(() => {
    const carousel = carouselRef.current;
    const middleItem = middleItemRef.current;

    if (!carousel || !middleItem) {
      return;
    }

    const left =
      middleItem.offsetLeft -
      carousel.clientWidth / 2 +
      middleItem.clientWidth / 2;

    carousel.scrollTo({ left, behavior: "auto" });
    carousel.classList.add("scroll-smooth");
  }, []);

  return (
    <div
      data-testid="hero-content"
      id="hero-content"
      className="flex flex-col pb-48"
    >
      <div className="flex flex-col items-center gap-2 sm:gap-4">
        <h1 className="text-slate-900 dark:text-white text-center text-xl md:text-2xl xl:text-3xl font-bold font-oswald">
          Find art that moves you
        </h1>
        <h2 className="text-slate-900 dark:text-white text-center text-md md:text-lg xl:text-xl font-bold font-roboto">
          We are <span className="italic font-medium">cultivators</span>,{" "}
          <span className="italic font-medium">curators</span>, and{" "}
          <span className="italic font-medium">connoisseurs</span> of artistic
          expression.
        </h2>
      </div>
      <div className="w-screen max-w-400 px-4 mt-2">
        <ul
          ref={carouselRef}
          className="featured-artworks h-[60vh] sm:h-140 flex overflow-x-scroll overflow-y-clip snap-x py-8 sm:py-12"
        >
          {carouselArt.map(
            ({ id, title, image, artist, description }, index) => (
              <motion.li
                whileInView={{
                  scale: 1.2,
                  transition: { duration: 0.5, type: "tween" },
                  zIndex: 1,
                }}
                ref={
                  index === Math.floor(carouselArt.length / 2)
                    ? middleItemRef
                    : null
                }
                key={id}
                data-accname={`Item ${id}`}
                style={{ backgroundImage: `url(${image.uri})` }}
                className="featured-artwork first:ml-[12.5%] last:mr-[12.5%] md:first:ml-[25%] md:last:mr-[25%]
                flex grow-0 shrink-0 basis-3/4 md:basis-1/2 snap-center bg-slate-200 dark:bg-slate-800 bg-cover bg-center"
                viewport={{
                  root: carouselRef,
                  amount: 0.6,
                  margin: "0px -20% 0px -20%",
                }}
              >
                <Link
                  data-testid={`artwork-${id}`}
                  to={`/artworks/${id}`}
                  className="relative w-full h-full flex flex-col justify-end"
                >
                  <div className="absolute m-1 p-2 max-w-70 bg-slate-950/85">
                    <h3 className="text-white text-sm sm:text-base font-bold font-oswald">
                      {title}
                    </h3>
                    <h4 className="text-slate-200 text-xs sm:text-sm italic mb-2">
                      By {artist}
                    </h4>
                    {description ? (
                      <p className="font-roboto text-xs text-slate-300">
                        {toPlainText(description).slice(0, 140)}...
                      </p>
                    ) : (
                      <p className="font-roboto text-xs text-slate-300">
                        No description available.
                      </p>
                    )}
                    <p className="text-slate-200 text-xs font-semibold mt-1 hover:underline">
                      More Details
                    </p>
                  </div>
                </Link>
              </motion.li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
};

const FeatureHighlights = () => {
  const points = [
    {
      icon: <MdImageSearch />,
      label: "Finding Art",
      text: "Discover unique artworks from emerging and established artists.",
    },
    {
      icon: <MdEuro />,
      label: "Bidding",
      text: "Place your bids and let our team handle the auction process on your behalf.",
    },
    {
      icon: <MdLocalShipping />,
      label: "Shipping",
      text: "Secure and reliable delivery straight to your doorstep.",
    },
  ];

  return (
    <div className="w-full flex justify-center items-center bg-slate-200 dark:bg-slate-800 py-24 md:py-48 px-4">
      <div className="max-w-300 flex flex-col md:flex-row justify-around gap-16">
        {points.map((point) => (
          <div key={point.label} className="w-full flex flex-col items-center">
            <div className="text-4xl bg-slate-50 dark:bg-slate-900 rounded-full p-4 mb-8 shadow-lg">
              {point.icon}
            </div>
            <h3 className="text-lg font-bold font-oswald mb-1">
              {point.label}
            </h3>
            <p className="text-center text-sm">{point.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ArtworkTabs = ({
  inAuction,
  featured,
  newArtists,
  editorsPicks,
}: {
  inAuction: FeaturedArtwork[];
  featured: FeaturedArtwork[];
  newArtists: FeaturedArtwork[];
  editorsPicks: FeaturedArtwork[];
}) => {
  const ARTWORK_TAB_LABELS = [
    "In Auction",
    "Featured",
    "New Artists",
    "Editors Picks",
  ] as const;

  type TabLabel = (typeof ARTWORK_TAB_LABELS)[number];

  const [activeTab, setActiveTab] = useState<TabLabel>("In Auction");

  const artworks = (() => {
    switch (activeTab) {
      case "In Auction":
        return inAuction;
      case "Featured":
        return featured;
      case "New Artists":
        return newArtists;
      case "Editors Picks":
        return editorsPicks;
      default:
        return [];
    }
  })();

  return (
    <div className="w-screen max-w-400 flex flex-col py-12 sm:py-24 px-4">
      <ul className="grow pb-2 flex justify-between sm:justify-start items-center gap-4 sm:gap-8 font-oswald font-medium text-base sm:text-lg md:text-xl border-b-2 border-slate-300 dark:border-slate-600">
        {ARTWORK_TAB_LABELS.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab as TabLabel)}
                className={`group relative cursor-pointer ${
                  isActive
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-300 ease-in-out"
                }`}
              >
                {tab}
                <div
                  className={`absolute -bottom-2.5 w-full h-0.5 ${
                    isActive
                      ? "bg-slate-900 dark:bg-white"
                      : "dark:bg-slate-600 group-hover:bg-slate-700 group-hover:dark:bg-slate-200 transition-all duration-300 ease-in-out"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="artworks pt-4 w-full overflow-x-scroll">
        <ul className="w-max flex gap-4">
          {artworks.map(({ id, title, image, artist, startingPrice }) => (
            <li key={id} data-testid={`artwork-${id}`} className="grow">
              <Link to={`/artworks/${id}`}>
                <img
                  src={image.uri}
                  alt={title ?? "Artwork image"}
                  className="w-full h-60 sm:h-80 md:h-100 shadow-lg"
                />
              </Link>
              <div className="mt-1 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-oswald font-bold">{title}</h3>
                  <h4 className="text-sm italic mb-1">By {artist}</h4>
                  <h5 className="font-oswald font-medium">{startingPrice} €</h5>
                </div>
                <Link
                  to={`/artworks/${id}`}
                  className="bg-rose-700 px-4 py-1.5 text-white font-medium text-sm rounded-full shadow-[0px_2px] shadow-rose-950 hover:bg-rose-800 active:shadow-[0px_0px] active:translate-y-0.5 transition-all duration-300 ease-in-out"
                >
                  Bid Here
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ArtGenres = () => {
  const genres = [
    {
      title: "Abstract",
      image:
        "https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGNvbG9yZnVsJTIwcGFpbnRpbmd8ZW58MXx8fHwxNzcyMjI3MjQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Impressionism",
      image:
        "https://images.unsplash.com/photo-1765814142687-c75e90ef4668?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbXByZXNzaW9uaXNtJTIwcGFpbnRpbmclMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzcyMjg4NTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Modernism",
      image:
        "https://images.unsplash.com/photo-1615184697985-c9bde1b07da7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm5pc3QlMjBjdWJpc3QlMjBwYWludGluZyUyMGFydHdvcmslMjBjYW52YXN8ZW58MXx8fHwxNzgzOTMzMjMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Surrealism",
      image:
        "https://images.unsplash.com/photo-1721539584886-ee210a18333f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJyZWFsaXNtJTIwZHJlYW0lMjBwYWludGluZ3xlbnwxfHx8fDE3NzIyODg1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Landscape",
      image:
        "https://images.unsplash.com/photo-1763491905755-185326526e9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBuYXR1cmUlMjBwYWludGluZyUyMHNjZW5pY3xlbnwxfHx8fDE3NzIyODg1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Portrait",
      image:
        "https://images.unsplash.com/photo-1763070605752-fe349372a651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBhaW50aW5nJTIwY2xhc3NpY2FsJTIwYXJ0fGVufDF8fHx8MTc3MjI4ODU4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Urban Scenes",
      image:
        "https://images.unsplash.com/photo-1762119594508-b9be29cd513d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHklMjBzdHJlZXQlMjBzY2VuZSUyMG9pbCUyMHBhaW50aW5nJTIwYXJ0d29ya3xlbnwxfHx8fDE3ODM5MzMyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Religious / Symbolic",
      image:
        "https://images.unsplash.com/photo-1578320340743-0314d3d66851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxyZWxpZ2lvdXMlMjBwYWludGluZyUyMGFydHdvcmslMjBjYW52YXMlMjBtYWRvbm5hJTIwYW5nZWwlMjBmcmVzY298ZW58MXx8fHwxNzgzOTMzNDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Indigenous / Folk",
      image:
        "https://images.unsplash.com/photo-1714249158250-f0092bb865c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2xrJTIwYXJ0JTIwaW5kaWdlbm91cyUyMHBhdHRlcm4lMjBjb2xvcmZ1bCUyMHBhaW50aW5nfGVufDF8fHx8MTc4MzkzMzIzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Realism",
      image:
        "https://images.unsplash.com/photo-1688902105043-baaa8b5c5e85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsaXNtJTIwcGFpbnRpbmclMjBjbGFzc2ljYWwlMjBmaWd1cmF0aXZlJTIwYXJ0fGVufDF8fHx8MTc4MzkzMzAxMXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <div className="w-full flex justify-center items-center bg-slate-200 dark:bg-slate-800 py-24 md:py-48 px-4">
      <div className="w-screen max-w-350 flex flex-col gap-12">
        <div>
          <h2 className="font-oswald font-bold text-xl sm:text-2xl text-slate-900 dark:text-white text-center mb-4">
            Explore Art Genres
          </h2>
          <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white text-center">
            Discover diverse artistic styles and movements.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-8 md:gap-y-12">
          {genres.map((genre) => (
            <div
              key={genre.title}
              className="flex flex-col items-center gap-4 cursor-pointer group"
            >
              <img
                src={genre.image}
                alt={genre.title}
                className="w-35 h-35 md:w-40 md:h-40 xl:w-45 xl:h-45 object-cover rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105"
              />

              <p className="font-oswald font-semibold text-lg text-slate-900 dark:text-slate-50 text-center">
                {genre.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const QuestionAnswer = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="grow flex flex-col">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-4 py-6 md:p-6 flex justify-between items-center font-semibold text-sm sm:text-base md:text-lg text-slate-900 dark:text-slate-50
          bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 ${isOpen ? "rounded-t-lg" : "rounded-lg"} shadow-lg cursor-pointer transition-all duration-300 ease-in-out`}
      >
        {question}
        <MdChevronLeft
          className={`text-rose-700 text-2xl ${isOpen ? "rotate-90" : "-rotate-90"} transition-all duration-300 ease-in-out`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-slate-200 dark:bg-slate-800 rounded-b-lg overflow-hidden"
          >
            <p className="p-6 text-slate-900 dark:text-slate-50">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqData = [
    {
      question: "How do I place a bid?",
      answer:
        "To place a bid, simply browse our featured artworks, click on the piece you're interested in, and select 'Bid Here'. You'll need to be signed in to place a bid. Our team will handle the auction process on your behalf and notify you if your bid is successful.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. Payment is required within 48 hours of winning an auction. All transactions are secure and encrypted for your protection.",
    },
    {
      question: "How does shipping work?",
      answer:
        "Once you've won an auction and completed payment, we carefully package your artwork and arrange secure delivery straight to your doorstep. Shipping costs vary based on the size and destination. We work with trusted carriers who specialize in fine art transportation.",
    },
    {
      question: "Can I return an artwork if I'm not satisfied?",
      answer:
        "We want you to love your purchase. If the artwork arrives damaged or doesn't match the description, you can return it within 14 days for a full refund. Please contact our support team immediately if you have any concerns.",
    },
    {
      question: "How do you authenticate artworks?",
      answer:
        "Every artwork in our collection is thoroughly vetted by our team of art experts. We verify provenance, examine condition reports, and work directly with artists and reputable galleries. Each piece comes with a certificate of authenticity.",
    },
    {
      question: "Are there any buyer's fees?",
      answer:
        "Yes, we charge a buyer's premium of 15% on the final hammer price. This fee covers authentication, secure handling, insurance, and customer support. All fees are clearly displayed before you confirm your bid.",
    },
  ];

  return (
    <div className="w-full flex justify-center items-center py-24 md:py-48 px-4">
      <div className="w-screen max-w-250 flex flex-col gap-12">
        <div>
          <h2 className="font-oswald font-bold text-xl sm:text-2xl text-slate-900 dark:text-white text-center mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white text-center">
            Find answers to common questions about our auction process and
            services
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqData.map((faq) => (
            <QuestionAnswer
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Home = ({ loaderData }: Route.ComponentProps) => {
  const { featuredArt } = loaderData;
  const { carousel, inAuction, featured, newArtists, editorsPicks } =
    featuredArt;
  return (
    <div
      data-testid="home"
      className="flex items-center flex-col pt-24 md:pt-32 lg:pt-48"
    >
      <HeroContent carouselArt={carousel} />
      <FeatureHighlights />
      <ArtworkTabs
        inAuction={inAuction}
        featured={featured}
        newArtists={newArtists}
        editorsPicks={editorsPicks}
      />
      <ArtGenres />
      <FAQ />
    </div>
  );
};

export default Home;
