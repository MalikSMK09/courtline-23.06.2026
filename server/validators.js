const COMMENT_MAX_LENGTH = 500;

export function validateVenueStats(body) {
  const errors = [];
  const { rating, review_count, review_total } = body;

  if (rating == null || review_count == null) {
    return { ok: false, errors: ['rating and review_count are required'] };
  }

  const ratingNum = Number(rating);
  const reviewCountNum = Number(review_count);
  const reviewTotalNum = review_total == null ? 0 : Number(review_total);

  if (Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
    errors.push('rating must be between 0 and 5');
  }
  if (Number.isNaN(reviewCountNum) || reviewCountNum < 0 || !Number.isInteger(reviewCountNum)) {
    errors.push('review_count must be a non-negative integer');
  }
  if (Number.isNaN(reviewTotalNum) || reviewTotalNum < 0 || !Number.isInteger(reviewTotalNum)) {
    errors.push('review_total must be a non-negative integer');
  }

  const optionalRatings = [
    ['cleanliness_rating', body.cleanliness_rating],
    ['court_condition_rating', body.court_condition_rating],
    ['communication_rating', body.communication_rating],
  ];

  for (const [field, value] of optionalRatings) {
    if (value == null) continue;
    const num = Number(value);
    if (Number.isNaN(num) || num < 0 || num > 5) {
      errors.push(`${field} must be between 0 and 5`);
    }
  }

  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      rating: ratingNum,
      review_count: reviewCountNum,
      review_total: reviewTotalNum,
      cleanliness_rating: body.cleanliness_rating == null ? null : Number(body.cleanliness_rating),
      court_condition_rating:
        body.court_condition_rating == null ? null : Number(body.court_condition_rating),
      communication_rating:
        body.communication_rating == null ? null : Number(body.communication_rating),
    },
  };
}

export function validateComment(body) {
  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name) errors.push('Name is required');
  if (!message) errors.push('Message is required');
  if (message.length > COMMENT_MAX_LENGTH) {
    errors.push(`Message must be at most ${COMMENT_MAX_LENGTH} characters`);
  }

  if (errors.length) return { ok: false, errors };
  return { ok: true, data: { name, message } };
}

export { COMMENT_MAX_LENGTH };
