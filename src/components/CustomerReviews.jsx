import "./CustomerReviews.css";

const reviews = [
  {
    name: "Riya Sharma",
    review: "An unforgettable experience! The rooms were luxurious and the hospitality unmatched.",
    rating: 5
  },
  {
    name: "Amit Verma",
    review: "Perfect stay with family. The ambience and services are top-notch!",
    rating: 4.5
  },
  {
    name: "Sneha Gupta",
    review: "Loved the experience! Highly recommend Hotel Tilak for anyone visiting Bhopal.",
    rating: 5
  },
    {
    name: "Raj Patel",
    review: "Excellent service and ambiance. Will definitely come back!",
    rating: 4.5
  },
    {
    name: "Priya Singh",
    review: "The staff went above and beyond to make our stay comfortable.",
    rating: 5
  },
    {
    name: "Karan Mehta",
    review: "A perfect blend of luxury and comfort. Highly recommended!",
    rating: 4.8
  }
];

export default function CustomerReviews() {
  return (
    <section className="reviews-section">
      <h2 className="reviews-title text-center">
        What Our Guests Say
      </h2>
      <div className="reviews-wrapper">
        {reviews.map((r, idx) => (
          <div className="review-card" key={idx} style={{ animationDelay: `${idx * 0.3}s` }}>
            <div className="review-rating">
              {"⭐".repeat(Math.floor(r.rating))}
            </div>
            <p className="review-text">"{r.review}"</p>
            <p className="reviewer-name">- {r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
