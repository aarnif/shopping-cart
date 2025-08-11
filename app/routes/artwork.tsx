import type { Route } from "./+types/artwork";
import type { Size, Image, Review, ShoppingCartItem } from "../types";
import { findArtworkById } from "../services/artworkService";
import { addToCart } from "../services/cartService";
import StarRating from "../components/StarRating";

import { v4 as uuidv4 } from "uuid";
import { useNavigate, useFetcher } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck } from "react-icons/fa6";
import { useState, Fragment } from "react";

export const loader = async ({ params }: Route.LoaderArgs) => {
  const artwork = await findArtworkById(Number(params.id));
  if (!artwork) {
    // Done same as in the React Router address book tutorial: https://reactrouter.com/tutorials/address-book#throwing-responses
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response("Not Found", { status: 404 });
  }
  return { artwork };
};

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const imageValue = formData.get("image");
  const sizeValue = formData.get("size");

  const newItem: ShoppingCartItem = {
    id: uuidv4(),
    title: formData.get("title") as string,
    artist: formData.get("artist") as string,
    image: JSON.parse(imageValue as string) as Image,
    size: JSON.parse(sizeValue as string) as Size,
    quantity: Number(formData.get("quantity")),
  };

  return addToCart(newItem);
};

const FullScreenImageView = ({
  fullScreenImageUri,
  setShowImageView,
}: {
  fullScreenImageUri: string;
  setShowImageView: (show: boolean) => void;
}) => {
  return (
    <button
      data-testid="full-screen-image-view"
      className="fixed inset-0 flex justify-center items-center bg-black/50 z-10 animate-fade-in"
      onClick={() => setShowImageView(false)}
    >
      <div className="p-16 w-full h-full flex justify-center items-center">
        <img
          data-testid="fullscreen-image"
          src={fullScreenImageUri}
          alt="Full screen image"
          className="max-h-full max-w-full object-contain"
        />
      </div>
    </button>
  );
};

const Review = ({ review }: { review: Review }) => {
  const { name, date, rating, text } = review;

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <div className="w-full sm:w-auto flex gap-2 sm:gap-4 items-center">
        <div className="w-10 min-w-10 h-10 md:min-w-12 md:h-12 xl:min-w-14 xl:h-14 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
        <div className="w-full flex flex-col justify-center sm:gap-1">
          <div className="min-w-[100px] flex flex-row sm:flex-col justify-between items-center sm:items-start">
            <h4 className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base font-semibold">
              {name}
            </h4>
            <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm xl:text-base">
              {date}
            </p>
          </div>
          <StarRating rating={rating} />
        </div>
      </div>
      <p className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base">{`"${text}"`}</p>
    </div>
  );
};

const ReviewStatistic = ({ reviews }: { reviews: Review[] }) => {
  const distribution = [
    { rating: 1, count: 0 },
    { rating: 2, count: 0 },
    { rating: 3, count: 0 },
    { rating: 4, count: 0 },
    { rating: 5, count: 0 },
  ];

  reviews.forEach((review) => {
    distribution[review.rating - 1].count++;
  });

  return (
    <div className="w-full max-w-[500px] flex flex-col justify-center items-center gap-2">
      {distribution.reverse().map(({ rating, count }) => {
        const value = Math.round((count / reviews.length) * 100);
        return (
          <div key={rating} className="w-full flex items-center gap-4">
            <StarRating rating={rating} />
            <div className="w-full relative h-1 rounded-lg overflow-hidden">
              <div className="absolute w-full h-1 bg-slate-200 dark:bg-slate-500" />
              <div
                className="absolute h-1 bg-slate-700 dark:bg-slate-300"
                style={{
                  width: `${value}%`,
                }}
              />
            </div>
            <div className="w-8 text-right text-slate-800 dark:text-slate-100 text-xs md:text-sm xl:text-base">
              {count}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const LatestItemModal = ({
  latestItem,
  setShowLatestItemModal,
}: {
  latestItem: {
    displayTitle: string;
    displayArtist: string;
    image: Image;
    size: Size;
  };
  setShowLatestItemModal: (show: boolean) => void;
}) => {
  const navigate = useNavigate();

  const proceedToCheckout = () => {
    console.log("Proceed to checkout");
    void navigate("/cart");
    setShowLatestItemModal(false);
  };

  const continueShopping = () => {
    console.log("Continue shopping");
    setShowLatestItemModal(false);
  };

  const { displayTitle, displayArtist, image, size } = latestItem;

  return (
    <motion.div
      key="overlay"
      data-testid="latest-item-modal-overlay"
      className="z-10 fixed inset-0 bg-black/50 flex justify-end items-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        data-testid="latest-item-modal"
        key="latestItemModal"
        initial={{ x: "100vw" }}
        animate={{ x: 0 }}
        exit={{ x: "100vw" }}
        transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
        className="w-full md:max-w-[400px] xl:max-w-[600px] h-[90vh] md:h-screen bg-white dark:bg-slate-800 flex flex-col overflow-hidden"
      >
        <div className="w-full p-4 bg-green-400 dark:bg-green-600 flex justify-center items-center gap-2">
          <div className="w-6 h-6 flex justify-center items-center rounded-full bg-white">
            <FaCheck className="w-4 h-4 text-green-400 dark:text-green-600 fill-current" />
          </div>
          <h1 className="text-white text-lg xl:text-xl font-semibold font-roboto-condensed">
            Added following item to cart:
          </h1>
        </div>
        <div className="w-full flex-grow py-8 px-6 flex flex-col gap-4">
          <div className="w-full flex justify-center items-center">
            <img
              className="w-auto max-h-[240px] md:max-h-[320px] xl:max-h-[400px] object-contain"
              src={image.uri}
              alt={displayTitle}
            />
          </div>
          <div className="w-full flex flex-col gap-4">
            <div>
              <h2 className="text-slate-900 dark:text-slate-100 text-sm md:text-base xl:text-lg font-bold font-roboto-condensed">
                {displayTitle}
              </h2>
              <h3 className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base italic">
                by {displayArtist}
              </h3>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-slate-700 dark:text-slate-300 text-xs md:text-sm xl:text-base font-medium">
                {`${size.width} x ${size.height} cm`}
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base xl:text-lg font-bold">
                {size.price} €
              </p>
            </div>
          </div>
        </div>
        <div className="w-full p-4 flex flex-col gap-2">
          <button
            data-testid="checkout-button"
            className="w-full py-2 px-4 bg-slate-800 dark:bg-slate-200 rounded-lg shadow-lg cursor-pointer flex justify-center items-center gap-2 text-white dark:text-slate-800 text-sm md:text-base xl:text-lg font-bold hover:bg-slate-900 dark:hover:bg-slate-300 active:bg-slate-900 dark:active:bg-slate-300 active:inset-shadow-sm transition-all duration-300 ease-in-out"
            onClick={proceedToCheckout}
          >
            Checkout
          </button>
          <button
            data-testid="continue-shopping-button"
            className="w-full py-2 px-4 flex justify-center items-center rounded-lg cursor-pointer border-[0.5px] border-slate-900 dark:border-slate-200 text-slate-700 dark:text-slate-200 text-sm md:text-base xl:text-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-700 active:bg-slate-200 dark:active:bg-slate-700 active:inset-shadow-sm transition-all duration-300 ease-in-out"
            onClick={continueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Artwork = ({ loaderData }: Route.ComponentProps) => {
  const { artwork } = loaderData;
  const { id, title, artist, image, description, sizes, reviews } = artwork;

  const navigate = useNavigate();
  const fetcher = useFetcher();

  const [showImageView, setShowImageView] = useState(false);
  const [selectedSize, setSelectedSize] = useState<Size>(sizes[0]);
  const [showLatestItemModal, setShowLatestItemModal] = useState(false);

  const selectedSizePrice = sizes.find(
    (size) =>
      size.width === selectedSize.width && size.height === selectedSize.height
  )?.price;

  const displayTitle = title || "Untitled";
  const displayArtist = artist || "Unknown Artist";

  return (
    <div
      data-testid={`artwork-${id}`}
      className="py-24 md:py-28 xl:py-32 px-4 md:px-6 xl:px-8 w-full flex-grow flex flex-col items-center justify-start bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="w-full max-w-[1400px] flex flex-col justify-center items-center md:flex-row gap-4 md:gap-8 xl:gap-16 animate-fade-from-down">
        <button
          data-testid="fullscreen-view-button"
          className="flex justify-center cursor-pointer"
          onClick={() => setShowImageView(true)}
        >
          <img
            src={image.uri}
            alt={`${title} by ${artist}`}
            className="max-w-full max-h-[1000px] object-contain shadow-xl"
          />
        </button>

        <div className="w-full flex flex-col gap-4 md:max-w-[450px]">
          <div>
            <h2
              data-testid="artwork-title"
              className="text-slate-900 dark:text-slate-100 text-lg md:text-xl font-bold text-center font-roboto-condensed"
            >
              {title}
            </h2>
            <h3 className="text-slate-700 dark:text-slate-300 text-base italic text-center">
              By {artist}
            </h3>
          </div>

          {description ? (
            <div
              data-testid="artwork-description"
              className="px-4 flex-grow text-slate-700 dark:text-gray-200 text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          ) : (
            <p
              data-testid="artwork-description"
              className="px-4 flex-grow text-slate-500 dark:text-gray-400 text-sm md:text-base italic"
            >
              No description available
            </p>
          )}

          <fetcher.Form method="post" className="flex flex-col gap-4">
            <input type="hidden" name="title" value={displayTitle} />
            <input type="hidden" name="artist" value={displayArtist} />
            <input type="hidden" name="image" value={JSON.stringify(image)} />
            <input type="hidden" name="quantity" value="1" />
            <div className="w-full flex flex-wrap gap-2 justify-center items-center">
              {sizes.map((size) => {
                const isChecked =
                  selectedSize.width === size.width &&
                  selectedSize.height === size.height;
                return (
                  <Fragment key={size.width + "x" + size.height}>
                    <label
                      id={isChecked ? "selected-size" : ""}
                      data-testid="size-option"
                      className={`border border-slate-400 dark:border-slate-500 text-slate-700 dark:text-slate-300 text-xs md:text-sm py-1.5 px-3 rounded-full cursor-pointer transition-all duration-300 ease-in-out flex items-center gap-2
                      ${
                        isChecked
                          ? "bg-slate-200 dark:bg-slate-600 border-slate-700 dark:border-slate-400"
                          : "hover:bg-slate-200 dark:hover:bg-slate-700 active:border-slate-700 dark:active:border-slate-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="size"
                        value={JSON.stringify(size)}
                        checked={isChecked}
                        onChange={() => setSelectedSize(size)}
                        className="sr-only"
                      />
                      {`${size.width} x ${size.height} cm`}
                    </label>
                  </Fragment>
                );
              })}
            </div>

            <h3
              data-testid="artwork-price"
              key={selectedSizePrice}
              className="text-slate-700 dark:text-slate-300 text-base text-center font-semibold animate-zoom-in-and-out"
            >
              {selectedSize && selectedSizePrice} €
            </h3>

            <div className="w-full flex flex-col-reverse md:flex-row gap-2 justify-center items-center">
              <button
                type="button"
                data-testid="back-button"
                className="w-full flex-grow basis-[50%] border border-slate-400 dark:border-slate-500 text-slate-700 dark:text-slate-300 font-semibold text-sm md:text-base xl:text-lg py-2 px-4 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 active:border-slate-500 dark:active:border-slate-400 active:bg-slate-100 dark:active:bg-slate-700 active:inset-shadow-sm transition-all duration-300 ease-in-out"
                onClick={() => void navigate("/artworks")}
              >
                Back
              </button>
              <button
                type="submit"
                data-testid="add-to-cart-button"
                className="w-full flex-grow basis-[50%] border bg-slate-800 dark:bg-slate-700 border-slate-800 dark:border-slate-700 text-white font-bold text-sm md:text-base xl:text-lg py-2 px-4 rounded-lg shadow-xl cursor-pointer hover:bg-slate-900 dark:hover:bg-slate-600 hover:border-slate-900 dark:hover:border-slate-600 active:bg-slate-900 dark:active:bg-slate-600 active:border-black dark:active:border-slate-600 active:inset-shadow-sm transition-all duration-300 ease-in-out"
                onClick={() => setShowLatestItemModal(true)}
              >
                Add to Cart
              </button>
            </div>
          </fetcher.Form>
        </div>
      </div>

      <div className="mt-8 w-full max-w-[1400px] flex flex-col gap-4 animate-fade-from-down">
        <h2 className="text-slate-700 dark:text-slate-300 text-base md:text-lg font-bold">
          Customer Reviews ({reviews.length})
        </h2>

        <ReviewStatistic reviews={reviews} />

        <div className="sm:mt-4 w-full flex flex-col gap-4 sm:gap-6">
          {reviews.map((review, index) => (
            <Review key={index} review={review} />
          ))}
        </div>
      </div>

      {showImageView && (
        <FullScreenImageView
          fullScreenImageUri={image.uri}
          setShowImageView={setShowImageView}
        />
      )}

      <AnimatePresence>
        {showLatestItemModal && (
          <LatestItemModal
            latestItem={{
              displayTitle,
              displayArtist,
              image,
              size: selectedSize,
            }}
            setShowLatestItemModal={setShowLatestItemModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Artwork;
