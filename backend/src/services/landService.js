import mockLandRecords from "../data/mockLandRecords.js";

const normalizeCoordinateKey = (latitude, longitude) => {
  return `${Number(latitude).toFixed(4)},${Number(longitude).toFixed(4)}`;
};

const calculateTrustScore = (record) => {
  let score = record.sellerTrustScore;

  if (record.legalStatus === "disputed") {
    score -= 25;
  }

  if (record.transactions.length > 3) {
    score -= 5;
  }

  if (record.ownership.titleType === "Freehold") {
    score += 8;
  }

  return Math.max(0, Math.min(100, score));
};

const assessRisk = (score, legalStatus) => {
  if (legalStatus === "disputed" || score < 45) {
    return {
      verdict: "High Risk",
      recommendation: "Avoid purchase until legal and title issues are resolved."
    };
  }

  if (score < 70) {
    return {
      verdict: "Moderate Risk",
      recommendation: "Proceed only after manual document verification and lawyer review."
    };
  }

  return {
    verdict: "Low Risk",
    recommendation: "Land appears safe to purchase based on current records."
  };
};

const verifyLandByCoordinates = (latitude, longitude) => {
  const key = normalizeCoordinateKey(latitude, longitude);
  const matchedRecord = mockLandRecords.find((item) => item.key === key);

  const fallbackRecord = {
    ownership: {
      ownerName: "Unknown Owner",
      ownershipSince: "2020-01-01",
      areaSqFt: 3000,
      titleType: "Under Review"
    },
    transactions: [{ date: "2020-01-01", type: "Registration", amount: 0, parties: "Unavailable" }],
    legalStatus: "clear",
    disputeNotes: ["No official registry match found. Manual records validation required."],
    sellerTrustScore: 58,
    zoning: "Unclassified",
    marketTrend: "Emerging"
  };

  const record = matchedRecord || fallbackRecord;
  const trustScore = calculateTrustScore(record);
  const risk = assessRisk(trustScore, record.legalStatus);

  return {
    coordinates: {
      latitude: Number(latitude),
      longitude: Number(longitude)
    },
    ...record,
    trustScore,
    risk
  };
};

export { verifyLandByCoordinates };
