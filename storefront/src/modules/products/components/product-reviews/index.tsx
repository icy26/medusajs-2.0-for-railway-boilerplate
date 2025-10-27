// modules/products/components/product-reviews.tsx
"use client";

import React, { useEffect, useState } from "react";
import { HttpTypes } from "@medusajs/types";

type Review = {
  id: string;
  name: string;
  rating: number; // 1-5
  title: string;
  comment: string;
  date: string;
};

type ProductReviewsProps = {
  productId: string;
};

const ProductReviews: React.FC<ProductReviewsProps> = ({ productId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock fetching reviews for the product
    const fetchReviews = async () => {
      setLoading(true);

      // TODO: replace with actual backend fetch
      const mockReviews: Review[] = [
        {
          id: "1",
          name: "Alice",
          rating: 5,
          title: "Amazing pillow!",
          comment: "Super soft and comfy. I sleep like a baby.",
          date: "2025-10-19",
        },
        {
          id: "2",
          name: "Bob",
          rating: 4,
          title: "Great, but slightly firm",
          comment: "Good quality, but a bit firmer than expected.",
          date: "2025-10-18",
        },
      ];

      setTimeout(() => {
        setReviews(mockReviews);
        setLoading(false);
      }, 500); // simulate network delay
    };

    fetchReviews();
  }, [productId]);

  if (loading) {
    return <div>Loading reviews...</div>;
  }

  if (!reviews.length) {
    return <div>No reviews yet.</div>;
  }

  return (
    <div className="flex flex-col gap-y-6">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="border rounded p-4 flex flex-col gap-y-2 bg-white shadow-sm"
        >
          <div className="flex justify-between items-center">
            <span className="font-semibold">{review.name}</span>
            <span className="text-yellow-500">
              {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
            </span>
          </div>
          <div className="font-bold">{review.title}</div>
          <div>{review.comment}</div>
          <div className="text-xs text-gray-500">{review.date}</div>
        </div>
      ))}
    </div>
  );
};

export default ProductReviews;
