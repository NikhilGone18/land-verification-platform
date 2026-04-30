const mockLandRecords = [
  {
    key: "28.6139,77.2090",
    ownership: {
      ownerName: "Aarav Sharma",
      ownershipSince: "2016-08-11",
      areaSqFt: 5400,
      titleType: "Freehold"
    },
    transactions: [
      { date: "2016-08-11", type: "Purchase", amount: 4200000, parties: "Rohan Mehta -> Aarav Sharma" },
      { date: "2011-03-04", type: "Inheritance", amount: 0, parties: "Family Transfer" }
    ],
    legalStatus: "clear",
    disputeNotes: [],
    sellerTrustScore: 88,
    zoning: "Residential",
    marketTrend: "Stable"
  },
  {
    key: "19.0760,72.8777",
    ownership: {
      ownerName: "Sunrise Realty LLP",
      ownershipSince: "2021-02-14",
      areaSqFt: 7200,
      titleType: "Leasehold"
    },
    transactions: [
      { date: "2021-02-14", type: "Purchase", amount: 9600000, parties: "Metro Assets -> Sunrise Realty LLP" },
      { date: "2019-10-22", type: "Mortgage", amount: 2500000, parties: "Sunrise Realty LLP / Urban Bank" }
    ],
    legalStatus: "disputed",
    disputeNotes: [
      "Boundary mismatch reported in municipal survey",
      "Pending civil claim filed on 2023-11-02"
    ],
    sellerTrustScore: 42,
    zoning: "Mixed Use",
    marketTrend: "Volatile"
  },
  {
    key: "12.9716,77.5946",
    ownership: {
      ownerName: "Priya Reddy",
      ownershipSince: "2018-06-25",
      areaSqFt: 4100,
      titleType: "Freehold"
    },
    transactions: [
      { date: "2018-06-25", type: "Purchase", amount: 5100000, parties: "Dev Holdings -> Priya Reddy" },
      { date: "2017-01-09", type: "Registration", amount: 0, parties: "Plot Subdivision" }
    ],
    legalStatus: "clear",
    disputeNotes: [],
    sellerTrustScore: 79,
    zoning: "Residential",
    marketTrend: "Growing"
  }
];

export default mockLandRecords;
